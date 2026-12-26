// Independent colour-grading post pass (the last pass in the pipeline).
//
// Strictly a per-pixel colour map: every output pixel is a function of the
// same input pixel only. No neighbour sampling, no blur / smoothing / denoise,
// no bloom, no extra dithering; the source is read with Nearest filtering at a
// 1:1 texel-to-pixel ratio, so pixel-art hard edges, grain and outlines are
// kept exactly and only colours change.
//
// The same maths is mirrored in tools/grade_check.py, which applies it to an
// ungraded screenshot and compares the result with the GPU-graded screenshot
// of the identical frame.
import * as THREE from "three";

export interface GradeParams {
  /** exposure in EV, applied in linear light (+0.25 EV = x1.19) */
  exposure: number;
  /** contrast around mid grey */
  contrast: number;
  /** global saturation */
  saturation: number;
  /** midtone gamma (>1 brightens mids, black and white points fixed) */
  gamma: number;
  /** shadow lift, fraction of the remaining headroom at black (0.08 = +8%) */
  shadows: number;
  /** extra saturation for orange hues (team armour, fire) */
  orangeSat: number;
  /** saturation change for blue hues (snow shade, ice) */
  blueSat: number;
  /** grey / black shadows -> low-saturation blue-violet (0..1) */
  shadowTint: number;
  /** pale snow -> cold white (0..1) */
  snowCool: number;
  /** dark blue-green foliage -> deeper teal (0..1) */
  foliageTeal: number;
}

export const DEFAULT_GRADE: GradeParams = {
  exposure: 0.25,
  contrast: 1.05,
  saturation: 1.08,
  gamma: 1.12,
  shadows: 0.08,
  orangeSat: 0.15,
  blueSat: -0.08,
  shadowTint: 0.55,
  snowCool: 0.5,
  foliageTeal: 0.6,
};

const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 res;         // source size in pixels (= canvas size)
uniform float enabled;
uniform float split;      // pixels left of this x (0..1) stay ungraded (A/B view)
uniform float exposure, contrast, saturation, gamma, shadows, orangeSat, blueSat;
uniform float shadowTint, snowCool, foliageTeal;
varying vec2 vUv;

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
// hue in degrees 0..360 (0 for greys)
float hueOf(vec3 c) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), d = mx - mn;
  if (d < 1e-5) return 0.0;
  float h;
  if (mx == c.r) h = mod((c.g - c.b) / d, 6.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else h = (c.r - c.g) / d + 4.0;
  return h * 60.0;
}
// 1 inside +-half of centre, fading to 0 over feather degrees (wraps around 360)
float hueWin(float h, float centre, float halfW, float feather) {
  float d = abs(mod(h - centre + 180.0, 360.0) - 180.0);
  return 1.0 - smoothstep(halfW, halfW + feather, d);
}

vec3 grade(vec3 c) {
  // 1. exposure in linear light, with a soft shoulder so highlight steps survive
  vec3 lin = pow(max(c, 0.0), vec3(2.2)) * exp2(exposure);
  vec3 over = max(lin - 0.6, 0.0);
  lin = min(lin, 0.6) + 0.4 * (1.0 - exp(-over / 0.4));
  c = pow(lin, vec3(1.0 / 2.2));
  // 2. shadow lift (by luma, so hue is kept): +shadows at black, fading out by the mids
  float l = luma(c);
  c += shadows * pow(1.0 - l, 3.0);
  // 3. midtone gamma
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / gamma));
  // 4. contrast around mid grey
  c = (c - 0.5) * contrast + 0.5;
  c = clamp(c, 0.0, 1.0);
  // 5. shadow tint: grey / black / brownish low-saturation darks -> low-sat blue-violet
  l = luma(c);
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = mx - mn;
  float dark = 1.0 - smoothstep(0.12, 0.5, l);
  float grey = 1.0 - smoothstep(0.06, 0.26, sat);
  vec3 violet = vec3(l) * vec3(0.96, 0.93, 1.19) / 0.9706;
  c = mix(c, violet, dark * grey * shadowTint);
  // 6. selective saturation: global, plus orange up / blue down
  float h = hueOf(c);
  l = luma(c);
  mx = max(c.r, max(c.g, c.b)); mn = min(c.r, min(c.g, c.b)); sat = mx - mn;
  float chroma = smoothstep(0.02, 0.1, sat); // greys have no meaningful hue
  // blue cut only for light blues (snow shade, ice); dark blue-green is foliage
  float fol = (1.0 - smoothstep(0.3, 0.48, l)) * hueWin(h, 195.0, 35.0, 20.0) * chroma;
  float k = saturation * (1.0 + orangeSat * hueWin(h, 28.0, 16.0, 14.0) * chroma)
                       * (1.0 + blueSat * hueWin(h, 212.0, 26.0, 16.0) * chroma * smoothstep(0.35, 0.5, l))
                       * (1.0 + 0.2 * foliageTeal * fol);
  c = vec3(l) + (c - vec3(l)) * k;
  // 7. colour separation
  //    snow: bright, nearly neutral -> cold white
  float snow = smoothstep(0.62, 0.86, l) * (1.0 - smoothstep(0.08, 0.2, sat));
  c = mix(c, vec3(l) * vec3(0.975, 0.99, 1.06) / 0.9934, snow * snowCool);
  //    foliage: dark blue / blue-green -> deeper teal (green pulled toward blue)
  c.g = mix(c.g, max(c.g, c.b * 0.92), fol * foliageTeal);
  return clamp(c, 0.0, 1.0);
}

void main() {
  // exact 1:1 read: the centre of the source texel under this fragment
  vec2 uv = (floor(gl_FragCoord.xy) + 0.5) / res;
  vec3 c = texture2D(tSrc, uv).rgb;
  if (enabled > 0.5 && uv.x >= split) c = grade(c);
  gl_FragColor = vec4(c, 1.0);
}
`;

export class ColorGrading {
  enabled = true;
  /** A/B: 0 = all graded, 0.5 = left half original */
  split = 0;
  readonly params: GradeParams;
  private readonly mat: THREE.ShaderMaterial;
  private readonly scene = new THREE.Scene();
  private readonly cam = new THREE.Camera();

  constructor(params: Partial<GradeParams> = {}) {
    this.params = { ...DEFAULT_GRADE, ...params };
    const uniforms: Record<string, THREE.IUniform> = {
      tSrc: { value: null },
      enabled: { value: 1 },
      split: { value: 0 },
      res: { value: new THREE.Vector2(1, 1) },
    };
    for (const k of Object.keys(this.params)) uniforms[k] = { value: 0 };
    this.mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, depthTest: false, depthWrite: false });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
  }

  /** draw src (same size as the canvas, Nearest) to the screen through the grade */
  render(renderer: THREE.WebGLRenderer, src: THREE.Texture, width: number, height: number) {
    const u = this.mat.uniforms;
    u.tSrc.value = src;
    (u.res.value as THREE.Vector2).set(width, height);
    u.enabled.value = this.enabled ? 1 : 0;
    u.split.value = this.split;
    for (const [k, v] of Object.entries(this.params)) u[k].value = v;
    renderer.setRenderTarget(null);
    renderer.render(this.scene, this.cam);
  }

  /** "exposure:0.3,contrast:1.1" -> partial params (URL tuning) */
  static parse(spec: string | null): Partial<GradeParams> {
    const out: Partial<GradeParams> = {};
    for (const part of (spec ?? "").split(",")) {
      const [k, v] = part.split(":");
      if (k && k in DEFAULT_GRADE && v !== undefined && !Number.isNaN(Number(v))) out[k as keyof GradeParams] = Number(v);
    }
    return out;
  }
}
