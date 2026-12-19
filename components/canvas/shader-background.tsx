"use client";

import { useEffect, useRef, useState } from "react";

const MAX_RIPPLES = 4;

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform float u_time;
  uniform float u_scroll;
  uniform vec4 u_ripples[4];

  // Smooth procedural harmonic field for abyssal volumetric light
  float silkField(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 1.45 + t * 0.22 + cos(p.y * 1.15 - t * 0.16));
    v += cos(p.y * 1.65 - t * 0.19 + sin(p.x * 1.35 + t * 0.14));
    v += sin((p.x * 0.8 - p.y * 1.1) + t * 0.12) * 0.55;
    return v * 0.36;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 sp = (uv - 0.5) * vec2(aspect, 1.0) * 2.0;
    vec2 p = sp;

    // Evolve vertical depth & subtle rotation feel with scroll
    p.y -= u_scroll * 1.45;
    p.x += sin(u_scroll * 3.14159) * 0.22;

    // Interactive click-driven concentric water waves (soft shaded troughs & subtle violet crests)
    vec2 rippleWarp = vec2(0.0);
    float rippleHighlight = 0.0;
    float rippleShadow = 0.0;

    for (int i = 0; i < 4; i++) {
      vec4 r = u_ripples[i];
      float age = u_time - r.z;
      if (r.w > 0.5 && age >= 0.0 && age < 2.2) {
        vec2 clickPos = (r.xy - 0.5) * vec2(aspect, 1.0) * 2.0;
        vec2 toFrag = sp - clickPos;
        float d = length(toFrag);
        float radius = age * 1.85;
        float delta = d - radius;

        float envelope = exp(-delta * delta * 18.0) * exp(-age * 1.35);
        float wave = sin(delta * 22.0) * envelope;
        vec2 dir = toFrag / max(d, 0.0001);

        rippleWarp += dir * wave * 0.13;
        rippleHighlight += max(wave, 0.0) * 0.095;
        rippleShadow += max(-wave, 0.0) * 0.045;
      }
    }

    // Fluid pointer displacement + water wave refraction
    vec2 ptr = (u_pointer - 0.5) * vec2(aspect, 1.0) * 2.0;
    ptr.y -= u_scroll * 1.45;
    float dist = length(p - ptr);
    float aura = exp(-dist * 1.85);
    vec2 warped = p + normalize(p - ptr + 0.0001) * aura * 0.18 + rippleWarp;

    float f1 = silkField(warped, u_time);
    float f2 = silkField(warped * 1.35 + vec2(f1 * 0.4), u_time * 0.85);

    // Soft caustic crest without harsh geometric grid lines
    float crest = smoothstep(0.32, 0.92, abs(f2));
    float contour = 1.0 - smoothstep(0.01, 0.055, abs(fract(f1 * 2.8) - 0.5));

    vec3 abyss = vec3(0.015, 0.015, 0.024);
    vec3 amethyst = vec3(0.545, 0.361, 0.965);
    vec3 orchid = vec3(0.659, 0.333, 0.969);
    vec3 pearlViolet = vec3(0.769, 0.710, 0.992);

    // Shift color balance gently across scroll journey
    float colorShift = clamp(0.35 + f1 * 0.35 + u_scroll * 0.45, 0.0, 1.0);
    vec3 accent = mix(amethyst, orchid, colorShift);

    float radialMask = 1.0 - smoothstep(0.2, 1.35, length(uv - vec2(0.55, 0.45)));

    vec3 color = abyss;
    color += accent * crest * (0.055 + aura * 0.075) * (0.4 + 0.6 * radialMask);
    color += accent * contour * (0.025 + aura * 0.05) * radialMask;
    color += mix(amethyst, orchid, 0.55) * aura * 0.06;
    color += mix(amethyst, pearlViolet, 0.35) * rippleHighlight;
    color = max(color - vec3(rippleShadow * 0.55), vec3(0.012, 0.012, 0.02));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const raf = window.requestAnimationFrame(() => setFallback(true));
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const initWebGL = () => {
      if (cancelled) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      });

      if (!gl) {
        setFallback(true);
        return;
      }

      function compile(type: number, source: string) {
        if (!gl) return null;
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      }

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) {
        setFallback(true);
        return;
      }

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        setFallback(true);
        return;
      }

      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      const posLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const resLoc = gl.getUniformLocation(program, "u_resolution");
      const ptrLoc = gl.getUniformLocation(program, "u_pointer");
      const timeLoc = gl.getUniformLocation(program, "u_time");
      const scrollLoc = gl.getUniformLocation(program, "u_scroll");
      const ripplesLoc =
        gl.getUniformLocation(program, "u_ripples[0]") ??
        gl.getUniformLocation(program, "u_ripples");

      const pointerTarget = { x: 0.58, y: 0.52 };
      const pointerCurrent = { x: 0.58, y: 0.52 };
      const rippleData = new Float32Array(MAX_RIPPLES * 4);
      let rippleCursor = 0;
      let scrollProgress = 0;
      let maxScroll = 1;
      let rafId = 0;
      const start = performance.now();

      const updateMaxScroll = () => {
        maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        scrollProgress = window.scrollY / maxScroll;
      };

      const handleResize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        updateMaxScroll();
      };

      const handlePointer = (e: PointerEvent) => {
        pointerTarget.x = e.clientX / Math.max(window.innerWidth, 1);
        pointerTarget.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      };

      const handlePointerDown = (e: PointerEvent) => {
        if (e.pointerType === "touch" || window.innerWidth < 1024) return;
        const elapsedSec = (performance.now() - start) * 0.001;
        const offset = rippleCursor * 4;
        rippleData[offset] = e.clientX / Math.max(window.innerWidth, 1);
        rippleData[offset + 1] = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
        rippleData[offset + 2] = elapsedSec;
        rippleData[offset + 3] = 1;
        rippleCursor = (rippleCursor + 1) % MAX_RIPPLES;
      };

      const handleScroll = () => {
        scrollProgress = window.scrollY / maxScroll;
      };

      let lastDraw = 0;

      const render = (now: number) => {
        if (document.hidden) {
          rafId = 0;
          return;
        }

        if (now - lastDraw >= 32) {
          lastDraw = now;
          pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.08;
          pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.08;

          gl.uniform2f(resLoc, canvas.width, canvas.height);
          gl.uniform2f(ptrLoc, pointerCurrent.x, pointerCurrent.y);
          gl.uniform1f(timeLoc, (now - start) * 0.001);
          gl.uniform1f(scrollLoc, scrollProgress);
          if (ripplesLoc) {
            gl.uniform4fv(ripplesLoc, rippleData);
          }

          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
        rafId = window.requestAnimationFrame(render);
      };

      const handleVisibility = () => {
        if (!document.hidden && rafId === 0) {
          rafId = window.requestAnimationFrame(render);
        }
      };

      handleResize();

      const resizeObserver = new ResizeObserver(updateMaxScroll);
      resizeObserver.observe(document.documentElement);

      window.addEventListener("resize", handleResize);
      window.addEventListener("pointermove", handlePointer, { passive: true });
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true,
        capture: true,
      });
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("visibilitychange", handleVisibility);

      if (!document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }

      teardown = () => {
        if (rafId !== 0) window.cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("pointermove", handlePointer);
        window.removeEventListener("pointerdown", handlePointerDown, {
          capture: true,
        });
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("visibilitychange", handleVisibility);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    const idleApi = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    let initialized = false;
    const startWebGL = () => {
      if (initialized || cancelled) return;
      initialized = true;
      window.removeEventListener("pointermove", startWebGL);
      window.removeEventListener("pointerdown", startWebGL);
      window.removeEventListener("scroll", startWebGL);
      initWebGL();
    };

    window.addEventListener("pointermove", startWebGL, { once: true, passive: true });
    window.addEventListener("pointerdown", startWebGL, { once: true, passive: true });
    window.addEventListener("scroll", startWebGL, { once: true, passive: true });

    const timerId = window.setTimeout(() => {
      if (typeof idleApi.requestIdleCallback === "function") {
        idleId = idleApi.requestIdleCallback(startWebGL, { timeout: 1500 });
      } else {
        startWebGL();
      }
    }, 1800);

    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", startWebGL);
      window.removeEventListener("pointerdown", startWebGL);
      window.removeEventListener("scroll", startWebGL);
      if (idleId !== 0 && typeof idleApi.cancelIdleCallback === "function") {
        idleApi.cancelIdleCallback(idleId);
      }
      if (timerId !== 0) window.clearTimeout(timerId);
      teardown?.();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-background"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 62% 40%, rgba(139,92,246,0.14), transparent), radial-gradient(ellipse 45% 45% at 35% 75%, rgba(168,85,247,0.1), transparent)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full"
    />
  );
}
