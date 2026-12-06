export const FULLSCREEN_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Mode 0: Prism Field — fluid caustic aurora in obsidian, molten amber & cyan
 * Mode 2: Studio Grid — crisp architectural blueprint horizon with soft light
 */
export const PRISM_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uMode; // 0.0 = prism, 1.0 = grid

  varying vec2 vUv;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0)
    );
    vec3 m = max(
      0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
      0.0
    );
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      val += amp * snoise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mouse = (uMouse - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.16;
    float scrollShift = uScroll * 0.32;

    // Domain-warped fluid prism field
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t, -scrollShift)),
      fbm(p * 1.45 + vec2(-t * 0.7, 3.1 + scrollShift))
    );
    vec2 r = vec2(
      fbm(p * 1.9 + 1.8 * q + vec2(mouse.x * 0.45, t * 0.6)),
      fbm(p * 1.9 + 1.8 * q + vec2(mouse.y * 0.45, -t * 0.5))
    );
    float f = fbm(p * 1.65 + 1.5 * r);

    // Caustic ribbon highlights
    float ridge = pow(1.0 - abs(f), 3.6);
    float mouseGlow = exp(-length(p - mouse) * 2.4);

    vec3 obsidian = vec3(0.027, 0.031, 0.051);
    vec3 deepSlate = vec3(0.055, 0.075, 0.125);
    vec3 moltenAmber = vec3(0.96, 0.62, 0.08);
    vec3 electricCyan = vec3(0.13, 0.83, 0.93);

    vec3 prismColor = mix(obsidian, deepSlate, smoothstep(-0.6, 0.7, f + q.x * 0.45));
    prismColor += moltenAmber * ridge * 0.24 * smoothstep(-0.15, 0.85, r.x + 0.3);
    prismColor += electricCyan * pow(max(0.0, r.y), 2.2) * 0.22;
    prismColor += mix(moltenAmber, electricCyan, 0.45) * mouseGlow * 0.19;

    // Subtle topographical contour lines
    float contour = smoothstep(0.955, 0.995, abs(sin((f + r.x * 0.4) * 18.0)));
    prismColor += vec3(0.96, 0.94, 0.90) * contour * 0.045;

    // Studio Grid mode
    vec2 gridUv = p * 9.0 + vec2(0.0, scrollShift * 3.0);
    vec2 gridLines = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
    float gridLine = 1.0 - min(min(gridLines.x, gridLines.y), 1.0);
    vec3 gridColor = obsidian;
    gridColor += deepSlate * (0.45 + 0.35 * mouseGlow);
    gridColor += mix(vec3(0.24, 0.28, 0.38), moltenAmber, mouseGlow * 0.75) * gridLine * 0.22;
    gridColor += electricCyan * exp(-length(p - vec2(0.35, 0.22)) * 2.2) * 0.09;

    vec3 finalCol = mix(prismColor, gridColor, clamp(uMode, 0.0, 1.0));

    // Radial vignette to keep edges calm and readable
    float vig = smoothstep(1.38, 0.28, length(p));
    finalCol *= mix(0.55, 1.0, vig);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;
