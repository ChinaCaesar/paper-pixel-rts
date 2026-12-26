// Low-resolution render target (1 texel = 1 art pixel) scaled up to the screen
// by an integer factor with nearest sampling. The upscale pass also draws a 1px
// dark outline wherever a pixel sits behind a much nearer neighbour (stack
// silhouettes against the ground or against each other). The composite is
// written at full canvas resolution and then drawn through the independent
// ColorGrading pass (src/colorGrading.ts), a strictly per-pixel colour map.
import * as THREE from "three";
import { ColorGrading } from "./colorGrading";

const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tFx;
uniform sampler2D tFog;
uniform float fogOn;
uniform mat4 invPV;
uniform vec2 world;
uniform vec2 texel;
uniform float depthRange;
uniform float threshold;
uniform vec3 outline;
uniform float heatSplit;
uniform float vignette;
uniform float spill;
varying vec2 vUv;
float D(vec2 uv) { return texture2D(tDepth, uv).x * depthRange; }
vec3 F(vec2 uv) { return texture2D(tFx, uv).rgb; }
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float d = D(vUv);
  float m = min(min(D(vUv + vec2(texel.x, 0.0)), D(vUv - vec2(texel.x, 0.0))),
                min(D(vUv + vec2(0.0, texel.y)), D(vUv - vec2(0.0, texel.y))));
  if (d - m > threshold) c = mix(c, outline, 0.82);

  // ---- volumetric fx: density -> stepped pixel palette ----
  vec3 fx = F(vUv);
  float heat = fx.r, smoke = fx.g, flash = fx.b;
  // capture-only explainer view (video recording, see __cap): left of heatSplit shows the raw heat
  // density that the fire palette below is built from, over a dimmed scene. 0 = off (the game).
  if (vUv.x < heatSplit) {
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    gl_FragColor = vec4(vec3(l * 0.16) + vec3(clamp(heat, 0.0, 1.0)), 1.0);
    return;
  }
  vec3 n1 = F(vUv + vec2(texel.x, 0.0)), n2 = F(vUv - vec2(texel.x, 0.0));
  vec3 n3 = F(vUv + vec2(0.0, texel.y)), n4 = F(vUv - vec2(0.0, texel.y));
  vec3 nmax = max(max(n1, n2), max(n3, n4));
  // warm light spilled on the snow around fire and flashes
  vec3 g = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 o = vec2(cos(a), sin(a)) * texel;
    g += F(vUv + o * 5.0) + F(vUv + o * 11.0);
  }
  g /= 16.0;
  c += vec3(1.0, 0.52, 0.18) * min(g.r * 0.55, 0.4) + vec3(1.0, 0.92, 0.7) * min(g.b * 0.8, 0.5);
  if (spill > 0.0) {
    // rich look: firelight reaches further over the snow, in a few dithered steps
    float wide = 0.0;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398 + 0.39;
      vec2 o = vec2(cos(a), sin(a)) * texel;
      wide += dot(F(vUv + o * 19.0).rb, vec2(1.0, 1.4)) + 0.7 * dot(F(vUv + o * 34.0).rb, vec2(1.0, 1.4));
    }
    float b4 = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
    wide = floor(min(wide / 8.0 * 1.5, 1.0) * 5.0 + b4 * 0.9) / 5.0;
    c *= 1.0 + vec3(0.75, 0.24, -0.16) * wide * spill;
  }
  float chk = mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0);
  // smoke: three greys, lit from above, dithered thin edge, soft rim
  const float TS = 0.16;
  if (smoke > TS) {
    float above = F(vUv + vec2(0.0, texel.y * 2.0)).g;
    vec3 sc = smoke > 0.62 ? vec3(0.27, 0.28, 0.30) : smoke > 0.38 ? vec3(0.41, 0.42, 0.44) : vec3(0.57, 0.58, 0.61);
    if (above < smoke - 0.08) sc += vec3(0.12, 0.12, 0.12);
    float a = smoke > 0.24 || chk > 0.5 ? 0.94 : 0.0;
    c = mix(c, sc, a);
  } else if (nmax.g > TS + 0.12) c = mix(c, vec3(0.2, 0.19, 0.21), 0.45);
  // fire: five bands from white-hot core to deep red, with a dark rim
  const float TH = 0.13;
  if (heat > TH) {
    vec3 fc = heat > 0.93 ? vec3(1.0, 0.98, 0.86) : heat > 0.72 ? vec3(1.0, 0.85, 0.3) :
              heat > 0.46 ? vec3(1.0, 0.6, 0.13) : heat > 0.26 ? vec3(0.93, 0.34, 0.1) : vec3(0.62, 0.18, 0.08);
    c = fc;
  } else if (nmax.r > TH) c = mix(c, vec3(0.2, 0.07, 0.04), 0.88);
  if (flash > 0.3) c = flash > 0.65 ? vec3(1.0) : vec3(1.0, 0.95, 0.72);

  // fog of war: rebuild this pixel's world position, sample the fog grid,
  // quantise to unknown / explored / visible with a 2x2 ordered-dither edge
  if (fogOn > 0.5) {
    vec4 w = invPV * vec4(vUv * 2.0 - 1.0, texture2D(tDepth, vUv).x * 2.0 - 1.0, 1.0);
    w /= w.w;
    float f = texture2D(tFog, vec2(w.x / world.x + 0.5, w.z / world.y + 0.5)).r;
    float b = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
    float level = floor(f * 2.0 + (b - 0.375) * 0.7);
    if (level < 0.5) c = mix(c, vec3(0.05, 0.07, 0.11), 0.84);
    else if (level < 1.5) c *= vec3(0.6, 0.64, 0.74); // explored: dimmed, hue kept
  }

  // fidelity-first: no tone curve or colour shifts, the art keeps its authored
  // colours; only a very light vignette frames the view
  vec2 q = vUv - 0.5;
  c *= 1.0 - vignette * dot(q, q) * 2.0;
  gl_FragColor = vec4(c, 1.0);
}
`;

export class PixelPipeline {
  scale = 3;
  /** world units per art pixel (>1 = zoomed out); art is resampled with nearest */
  zoom = 1;
  /** draw at this size (CSS px) instead of the window's */
  size: [number, number] | null = null;
  width = 0; // art pixels
  height = 0;
  /** capture-only explainer: screen fraction (from the left) drawn as the raw heat density; 0 = off */
  heatSplit = 0;
  /** corner darkening; spill > 0: wide firelight (?fx=rich) */
  vignette = 0.08;
  spill = 0;
  readonly target: THREE.WebGLRenderTarget;
  /** density buffer for volumetric fx (R heat, G smoke, B flash) */
  readonly fxTarget: THREE.WebGLRenderTarget;
  private readonly post: THREE.Scene;
  private readonly postCam = new THREE.Camera();
  private readonly mat: THREE.ShaderMaterial;
  /** composite at canvas resolution (8-bit, Nearest), input of the colour grade */
  readonly postTarget: THREE.WebGLRenderTarget;
  /** independent colour-grading pass; null = draw the composite straight to the screen */
  grading: ColorGrading | null = new ColorGrading();

  /** host: element whose size the view fills (defaults to the window) */
  constructor(private readonly renderer: THREE.WebGLRenderer, private readonly canvas: HTMLCanvasElement, private readonly host?: HTMLElement) {
    this.target = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthTexture: new THREE.DepthTexture(4, 4),
    });
    this.target.depthTexture!.minFilter = THREE.NearestFilter;
    this.target.depthTexture!.magFilter = THREE.NearestFilter;
    this.fxTarget = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: false,
    });
    this.postTarget = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: false,
      type: THREE.UnsignedByteType,
    });
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        tColor: { value: this.target.texture },
        tDepth: { value: this.target.depthTexture },
        tFx: { value: this.fxTarget.texture },
        tFog: { value: null },
        fogOn: { value: 0 },
        heatSplit: { value: 0 },
        vignette: { value: 0.08 },
        spill: { value: 0 },
        invPV: { value: new THREE.Matrix4() },
        world: { value: new THREE.Vector2(1, 1) },
        texel: { value: new THREE.Vector2() },
        depthRange: { value: 1 },
        threshold: { value: 5 },
        outline: { value: new THREE.Color(0x141c2b) },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.post = new THREE.Scene();
    this.post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
  }

  /** Fit the art-pixel buffer to the window at an integer scale. */
  resize(scale = this.scale) {
    this.scale = Math.max(1, Math.round(scale));
    const aw = this.size?.[0] ?? (this.host?.clientWidth || window.innerWidth), ah = this.size?.[1] ?? (this.host?.clientHeight || window.innerHeight);
    const w = Math.max(64, Math.ceil(aw / this.scale / 2) * 2);
    const h = Math.max(64, Math.ceil(ah / this.scale / 2) * 2);
    this.width = w;
    this.height = h;
    this.target.setSize(w, h);
    this.fxTarget.setSize(w, h);
    this.onResize?.(w, h);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w * this.scale, h * this.scale, false);
    this.postTarget.setSize(w * this.scale, h * this.scale);
    this.canvas.style.width = `${w * this.scale}px`;
    this.canvas.style.height = `${h * this.scale}px`;
    (this.mat.uniforms.texel.value as THREE.Vector2).set(1 / w, 1 / h);
  }

  onResize: ((w: number, h: number) => void) | null = null;


  /** enable fog of war: grid texture covering a world of size w x h centred on the origin */
  setFog(tex: THREE.Texture | null, w = 1, h = 1) {
    this.mat.uniforms.tFog.value = tex;
    this.mat.uniforms.fogOn.value = tex ? 1 : 0;
    (this.mat.uniforms.world.value as THREE.Vector2).set(w, h);
  }
  private readonly clear = new THREE.Color(0, 0, 0);

  /** fxScene: volumetric particles, splatted into the density buffer */
  render(scene: THREE.Scene, camera: THREE.OrthographicCamera, fxScene?: THREE.Scene) {
    this.mat.uniforms.depthRange.value = camera.far - camera.near;
    this.mat.uniforms.heatSplit.value = this.heatSplit;
    this.mat.uniforms.vignette.value = this.vignette;
    this.mat.uniforms.spill.value = this.spill;
    camera.updateMatrixWorld();
    (this.mat.uniforms.invPV.value as THREE.Matrix4).multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    this.renderer.setRenderTarget(this.target);
    this.renderer.render(scene, camera);
    this.renderer.setRenderTarget(this.fxTarget);
    const prev = this.renderer.getClearColor(new THREE.Color()), prevA = this.renderer.getClearAlpha();
    this.renderer.setClearColor(this.clear, 0);
    this.renderer.clear(true, false, false);
    if (fxScene) {
      const bg = fxScene.background;
      fxScene.background = null;
      this.renderer.render(fxScene, camera);
      fxScene.background = bg;
    }
    this.renderer.setClearColor(prev, prevA);
    if (this.grading) {
      this.renderer.setRenderTarget(this.postTarget);
      this.renderer.render(this.post, this.postCam);
      this.grading.render(this.renderer, this.postTarget.texture, this.postTarget.width, this.postTarget.height);
    } else {
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.post, this.postCam);
    }
  }
}
