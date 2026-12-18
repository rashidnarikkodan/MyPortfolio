"use client";

import { useEffect, useRef } from "react";

interface WaveRipple {
  x: number;
  y: number;
  startedAt: number;
  maxRadius: number;
}

const DURATION_MS = 1150;

export function ClickWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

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

        // Ease-out water expansion
        const eased = 1 - Math.pow(1 - progress, 3);
        const fade = Math.pow(1 - progress, 1.45);
        const radius = Math.max(6, eased * ripple.maxRadius);

        // Subtle radial water refraction glow inside the crest
        const innerR = Math.max(0, radius * 0.55);
        const glow = ctx.createRadialGradient(
          ripple.x,
          ripple.y,
          innerR,
          ripple.x,
          ripple.y,
          radius
        );
        glow.addColorStop(0, "rgba(139, 92, 246, 0)");
        glow.addColorStop(0.75, `rgba(139, 92, 246, ${(0.08 * fade).toFixed(4)})`);
        glow.addColorStop(0.95, `rgba(168, 85, 247, ${(0.14 * fade).toFixed(4)})`);
        glow.addColorStop(1, "rgba(196, 181, 253, 0)");

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Primary water crest ring
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${(0.58 * fade).toFixed(4)})`;
        ctx.lineWidth = Math.max(1, 2.2 * (1 - progress * 0.6));
        ctx.stroke();

        // Trailing concentric water ripples
        const secondRadius = radius * 0.72;
        if (secondRadius > 4) {
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, secondRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(0.36 * fade).toFixed(4)})`;
          ctx.lineWidth = Math.max(0.75, 1.4 * (1 - progress * 0.5));
          ctx.stroke();
        }

        const thirdRadius = radius * 0.46;
        if (thirdRadius > 4) {
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, thirdRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(196, 181, 253, ${(0.22 * fade).toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (ripples.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      const x = e.clientX;
      const y = e.clientY;
      const maxDx = Math.max(x, width - x);
      const maxDy = Math.max(y, height - y);
      const maxRadius = Math.min(Math.hypot(maxDx, maxDy) * 0.42 + 120, 420);

      ripples.push({
        x,
        y,
        startedAt: performance.now(),
        maxRadius,
      });

      if (ripples.length > 6) {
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
