// 先画到低分辨率画布（1 像素 = 1 美术像素），再按整数倍最近邻放大，所以边缘永远是硬的。
// 放大时顺便按深度差描 1 像素深色轮廓，并把“热度 / 烟 / 闪光”密度换成分档的像素火焰。
import * as THREE from "three";

const VERT = "varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const FRAG = /* glsl */ `
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tFx;
uniform vec2 texel;
uniform float depthRange;
varying vec2 vUv;
float D(vec2 o) { return texture2D(tDepth, vUv + o).x * depthRange; }
vec3 F(vec2 o) { return texture2D(tFx, vUv + o).rgb; }
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  vec2 dx = vec2(texel.x, 0.0), dy = vec2(0.0, texel.y);
  float near = min(min(D(dx), D(-dx)), min(D(dy), D(-dy)));
  if (D(vec2(0.0)) - near > 5.0) c = mix(c, vec3(0.078, 0.11, 0.169), 0.82);

  vec3 fx = F(vec2(0.0));
  vec3 nmax = max(max(F(dx), F(-dx)), max(F(dy), F(-dy)));
  vec3 glow = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 o = vec2(cos(a), sin(a)) * texel;
    glow += F(o * 5.0) + F(o * 11.0);
  }
  glow /= 16.0;
  c += vec3(1.0, 0.52, 0.18) * min(glow.r * 0.55, 0.4) + vec3(1.0, 0.92, 0.7) * min(glow.b * 0.8, 0.5);

  // vUv 对应的低分辨率像素，用来做棋盘抖动
  vec2 px = floor(vUv / texel);
  if (fx.g > 0.16) {
    vec3 s = fx.g > 0.62 ? vec3(0.27, 0.28, 0.30) : fx.g > 0.38 ? vec3(0.41, 0.42, 0.44) : vec3(0.57, 0.58, 0.61);
    if (F(dy * 2.0).g < fx.g - 0.08) s += 0.12;
    if (fx.g > 0.24 || mod(px.x + px.y, 2.0) > 0.5) c = mix(c, s, 0.94);
  } else if (nmax.g > 0.28) c = mix(c, vec3(0.2, 0.19, 0.21), 0.45);
  if (fx.r > 0.13) {
    c = fx.r > 0.93 ? vec3(1.0, 0.98, 0.86) : fx.r > 0.72 ? vec3(1.0, 0.85, 0.3) :
        fx.r > 0.46 ? vec3(1.0, 0.6, 0.13) : fx.r > 0.26 ? vec3(0.93, 0.34, 0.1) : vec3(0.62, 0.18, 0.08);
  } else if (nmax.r > 0.13) c = mix(c, vec3(0.2, 0.07, 0.04), 0.88);
  if (fx.b > 0.3) c = fx.b > 0.65 ? vec3(1.0) : vec3(1.0, 0.95, 0.72);
  gl_FragColor = vec4(c, 1.0);
}`;

export class Pipeline {
  constructor(renderer) {
    this.renderer = renderer;
    this.scale = 3;
    const nearest = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false };
    this.depth = new THREE.DepthTexture(4, 4);
    this.depth.minFilter = this.depth.magFilter = THREE.NearestFilter;
    this.target = new THREE.WebGLRenderTarget(4, 4, { ...nearest, depthTexture: this.depth });
    this.fxTarget = new THREE.WebGLRenderTarget(4, 4, { ...nearest, depthBuffer: false });
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
      uniforms: {
        tColor: { value: this.target.texture }, tDepth: { value: this.depth }, tFx: { value: this.fxTarget.texture },
        texel: { value: new THREE.Vector2() }, depthRange: { value: 1 },
      },
    });
    this.post = new THREE.Scene();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat);
    quad.frustumCulled = false;
    this.post.add(quad);
    this.postCam = new THREE.Camera();
  }

  resize(cssW, cssH, scale) {
    this.scale = scale;
    // 向上取偶数，画布可能比窗口大一两个像素，由页面裁掉
    this.w = Math.max(64, Math.ceil(cssW / scale / 2) * 2);
    this.h = Math.max(64, Math.ceil(cssH / scale / 2) * 2);
    this.target.setSize(this.w, this.h);
    this.fxTarget.setSize(this.w, this.h);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(this.w * scale, this.h * scale, true);
    this.mat.uniforms.texel.value.set(1 / this.w, 1 / this.h);
  }

  render(scene, camera, fxScene) {
    const r = this.renderer;
    this.mat.uniforms.depthRange.value = camera.far - camera.near;
    r.setRenderTarget(this.target);
    r.render(scene, camera);
    r.setRenderTarget(this.fxTarget);
    r.setClearColor(0x000000, 0);
    r.render(fxScene, camera);
    r.setRenderTarget(null);
    r.render(this.post, this.postCam);
  }
}
