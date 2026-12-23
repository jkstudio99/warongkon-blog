import React, { useEffect, useRef, useState } from "react";
import { WorksDecorAsset6 } from "../portfolio/FramerDecorSvgs";

interface WaveGradientHeroProps {
  title: string;
  subtitle: string;
  fallbackImageSrc: string;
  fallbackImageSrcSet?: string;
}

const VERTEX_SHADER_SRC = `#version 300 es
precision highp float;
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;
uniform float u_waveSpeed;
uniform float u_waveFreqX;
uniform float u_waveFreqY;
uniform float u_waveAngle;
uniform float u_waveAmplitude;
uniform float u_maskSoftness;
uniform float u_blendAmount;
uniform int u_colors_length;
uniform vec4 u_colors[4];
uniform vec2 u_mouseOffset;

#define S(a,b,t) smoothstep(a,b,t)

mat2 Rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 hash(vec2 p) {
  float s = u_seed;
  vec2 k1 = vec2(2127.1 + s * 13.37, 81.17 + s * 7.31);
  vec2 k2 = vec2(1269.5 + s * 11.13, 283.37 + s * 5.79);
  p = vec2(dot(p, k1), dot(p, k2));
  return fract(sin(p) * (43758.5453 + s * 1.618));
}

float noise(in vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float n = mix(
    mix(dot(-1.0 + 2.0 * hash(i), f),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(-1.0 + 2.0 * hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
  return 0.5 + 0.5 * n;
}

vec3 getColor(int idx) {
  if (u_colors_length < 1) return vec3(0.0);
  int safeIdx = clamp(idx, 0, u_colors_length - 1);
  return u_colors[safeIdx].rgb;
}

float seedF(float base) {
  return base * (1.0 + 0.5 * sin(u_seed * 3.17 + base));
}

vec2 warpUV(vec2 uv) {
  float t = u_time * u_waveSpeed;
  float angleOffset = sin(u_seed * 2.73) * 30.0;
  mat2 dirRot = Rot(radians(u_waveAngle + angleOffset));
  vec2 ruv = dirRot * uv;

  float fxMod = seedF(u_waveFreqX);
  float fyMod = seedF(u_waveFreqY);

  float phaseX = fract(sin(u_seed * 7.19) * 437.58) * 6.2832;
  float phaseY = fract(cos(u_seed * 3.41) * 291.37) * 6.2832;

  float harmonic = sin(u_seed * 1.23) * 0.5;
  float a = fyMod * ruv.y - sin(ruv.x * fxMod + ruv.y - t + phaseX);
  a += harmonic * sin(ruv.x * fxMod * 2.0 + ruv.y * 0.5 + t * 0.7 + phaseY);

  a = smoothstep(
    cos(a) * u_maskSoftness,
    sin(a) * u_maskSoftness + 3.0,
    cos(a - fyMod * ruv.y) - sin(a - fxMod * ruv.x)
  );

  a *= u_waveAmplitude;
  uv = cos(a) * uv + sin(a) * vec2(-uv.y, uv.x);
  return uv;
}

void main() {
  vec2 fragCoord = v_uv * u_resolution;
  vec2 uv = fragCoord / u_resolution.xy;
  float ratio = u_resolution.x / max(1.0, u_resolution.y);
  float t = u_time * u_waveSpeed;

  vec2 tuv = (uv - 0.5) + u_mouseOffset * 0.04;
  vec2 seedShift = vec2(sin(u_seed * 4.37), cos(u_seed * 5.91)) * 100.0;
  float degree = noise(vec2(t * 0.1, tuv.x * tuv.y) + seedShift);
  tuv.y *= 1.0 / ratio;
  tuv *= Rot(radians((degree - 0.5) * 720.0 + 180.0));
  tuv.y *= ratio;

  vec2 uv2 = (fragCoord * 2.0 - u_resolution.xy) / (u_resolution.x + u_resolution.y) * 2.0;
  float preRotAngle = fract(sin(u_seed * 5.63) * 173.29) * 6.2832;
  uv2 *= Rot(preRotAngle);
  vec2 warped = warpUV(uv2) * 0.5 + 0.5;

  vec2 blendUV = mix(tuv, warped - 0.5, u_blendAmount);
  float layerRot1 = -5.0 + sin(u_seed * 1.83) * 20.0;
  float layerRot2 = 10.0 + cos(u_seed * 2.47) * 20.0;

  vec3 c0 = getColor(0);
  vec3 c1 = getColor(1);
  vec3 c2 = getColor(2);
  vec3 c3 = getColor(3);

  vec3 layer1 = mix(c0, c2, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot1))).x));
  vec3 layer2 = mix(c3, c1, S(-0.3, 0.3, (blendUV * Rot(radians(layerRot2))).x));
  vec3 col = mix(layer1, layer2, S(0.3, -0.3, blendUV.y));

  col = mix(col, col * col + 0.5 * sqrt(col), 0.3);
  fragColor = vec4(col, 1.0);
}
`;

export default function WaveGradientHero({
  title,
  subtitle,
  fallbackImageSrc,
  fallbackImageSrcSet,
}: WaveGradientHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  });
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compileShader = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      seed: gl.getUniformLocation(program, "u_seed"),
      waveSpeed: gl.getUniformLocation(program, "u_waveSpeed"),
      waveFreqX: gl.getUniformLocation(program, "u_waveFreqX"),
      waveFreqY: gl.getUniformLocation(program, "u_waveFreqY"),
      waveAngle: gl.getUniformLocation(program, "u_waveAngle"),
      waveAmplitude: gl.getUniformLocation(program, "u_waveAmplitude"),
      maskSoftness: gl.getUniformLocation(program, "u_maskSoftness"),
      blendAmount: gl.getUniformLocation(program, "u_blendAmount"),
      colorsLen: gl.getUniformLocation(program, "u_colors_length"),
      colors: gl.getUniformLocation(program, "u_colors"),
      mouseOffset: gl.getUniformLocation(program, "u_mouseOffset"),
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      // The gradient has no sharp edges, so half resolution looks the same.
      const dpr = 0.5;
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Framer /works Wave Gradient palette: #efeee6, #ea6c11, #598cff, rgb(233, 84, 206)
    const colorsFlat = new Float32Array([
      239 / 255, 238 / 255, 230 / 255, 1.0,
      234 / 255, 108 / 255, 17 / 255, 1.0,
      89 / 255, 140 / 255, 255 / 255, 1.0,
      233 / 255, 84 / 255, 206 / 255, 1.0,
    ]);

    let rafId = 0;
    let lastFrame = 0;
    let inView = true;
    const start = performance.now();
    setWebglReady(true);

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      // The wave drifts slowly: about 30 frames a second is enough.
      if (now - lastFrame < 32) return;
      lastFrame = now;
      const elapsed = (now - start) * 0.001;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;

      gl.useProgram(program);
      if (loc.resolution) gl.uniform2f(loc.resolution, canvas.width, canvas.height);
      if (loc.time) gl.uniform1f(loc.time, elapsed + 1.5);
      if (loc.seed) gl.uniform1f(loc.seed, 50.0);
      if (loc.waveSpeed) gl.uniform1f(loc.waveSpeed, 1.5);
      if (loc.waveFreqX) gl.uniform1f(loc.waveFreqX, 2.5);
      if (loc.waveFreqY) gl.uniform1f(loc.waveFreqY, 6.0);
      if (loc.waveAngle) gl.uniform1f(loc.waveAngle, 90.0);
      if (loc.waveAmplitude) gl.uniform1f(loc.waveAmplitude, 0.8);
      if (loc.maskSoftness) gl.uniform1f(loc.maskSoftness, 1.7);
      if (loc.blendAmount) gl.uniform1f(loc.blendAmount, 0.6);
      if (loc.colorsLen) gl.uniform1i(loc.colorsLen, 4);
      if (loc.colors) gl.uniform4fv(loc.colors, colorsFlat);
      if (loc.mouseOffset) gl.uniform2f(loc.mouseOffset, m.x, m.y);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    // Draw only while the hero is on screen and the tab is visible.
    const syncLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (inView && !document.hidden) rafId = window.requestAnimationFrame(render);
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncLoop();
    });
    io.observe(container);
    document.addEventListener("visibilitychange", syncLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <section aria-label="Works Introduction" className="w-full bg-[#faf9f5]">
      <header
        ref={containerRef}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          mouseRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -2;
        }}
        onMouseLeave={() => {
          mouseRef.current.tx = 0;
          mouseRef.current.ty = 0;
        }}
        className="relative mx-auto -mt-[60px] flex h-[384px] max-w-[1440px] items-center justify-center overflow-hidden border border-t-0 border-[#c6c6c6] bg-[#efeee6] px-[64px] pt-[60px] max-md:h-[340px] max-md:px-[32px]"
      >
        {/* Static fallback gradient image + WebGL2 Wave Gradient canvas */}
        <img
          src={fallbackImageSrc}
          srcSet={fallbackImageSrcSet}
          sizes="(max-width: 1440px) 100vw, 1440px"
          fetchPriority="high"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
            webglReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Decorative Asset 6 SVG at bottom-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[108px] -right-[36px] z-10 w-[374px] max-md:-bottom-[49px] max-md:-right-[18px] max-md:w-[187px]"
          style={{ color: "rgba(235, 239, 255, 0.3)" }}
        >
          <WorksDecorAsset6 className="block h-auto w-full" />
        </div>

        {/* Centered inner content matching Framer max-w-[1200px] */}
        <div className="relative z-20 mx-auto w-full max-w-[1200px] max-md:text-center">
          <h1 data-gsap-hero-text className="font-serif text-[60px] font-medium leading-[1.2] tracking-[-0.04em] text-[#1a1c1c] max-lg:text-[52px] max-md:text-[44px]">
            {title}
          </h1>
          <p data-gsap-hero-text className="mt-2 font-serif text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0f1112] max-lg:text-[24px] max-md:text-[20px]">
            {subtitle}
          </p>
        </div>
      </header>
    </section>
  );
}
