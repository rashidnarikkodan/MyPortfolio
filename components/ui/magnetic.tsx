"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const applyTransform = () => {
      rafId = 0;
      el.style.transform = `translate3d(${nextX.toFixed(2)}px, ${nextY.toFixed(2)}px, 0)`;
    };

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      nextX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      nextY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    const handleLeave = () => {
      nextX = 0;
      nextY = 0;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
