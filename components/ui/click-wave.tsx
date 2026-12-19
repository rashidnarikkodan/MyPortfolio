"use client";

import { useEffect, useRef } from "react";

interface WaveRipple {
  x: number;
  y: number;
  startedAt: number;
  maxRadius: number;
}

const DURATION_MS = 1350;

export function ClickWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    if (reducedMotion || !desktopQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ripples: WaveRipple[] = [];
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        const elapsed = now - ripple.startedAt;
        const progress = elapsed / DURATION_MS;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Smooth fluid expansion with gentle exponential decay
        const eased = 1 - Math.pow(1 - progress, 3.2);
        const fade = Math.pow(1 - progress, 1.75);
        const radius = Math.max(12, eased * ripple.maxRadius);
        const innerR = Math.max(0, radius * 0.25);

        // Multi-band shaded water waves (trough shadows + soft violet crests, no hard stroke borders)
        const waveShade = ctx.createRadialGradient(
          ripple.x,
          ripple.y,
          innerR,
          ripple.x,
          ripple.y,
          radius
        );

        waveShade.addColorStop(0, "rgba(4, 4, 10, 0)");
        waveShade.addColorStop(
          0.26,
          `rgba(124, 58, 237, ${(0.035 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(
          0.42,
          `rgba(4, 4, 10, ${(0.14 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(
          0.56,
          `rgba(139, 92, 246, ${(0.06 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(
          0.7,
          `rgba(4, 4, 10, ${(0.18 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(
          0.84,
          `rgba(167, 139, 250, ${(0.11 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(
          0.93,
          `rgba(196, 181, 253, ${(0.065 * fade).toFixed(4)})`
        );
        waveShade.addColorStop(1, "rgba(139, 92, 246, 0)");

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = waveShade;
        ctx.fill();
      }

      if (ripples.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        e.pointerType === "touch" ||
        window.innerWidth < 1024 ||
        (e.button !== 0 && e.pointerType === "mouse")
      ) {
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      const maxDx = Math.max(x, width - x);
      const maxDy = Math.max(y, height - y);
      const maxRadius = Math.min(Math.hypot(maxDx, maxDy) * 0.36 + 110, 360);

      ripples.push({
        x,
        y,
        startedAt: performance.now(),
        maxRadius,
      });

      if (ripples.length > 5) {
        ripples.shift();
      }

      if (rafId === 0) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
      capture: true,
    });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown, {
        capture: true,
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
    />
  );
}
