"use client";

import { useEffect, useRef } from "react";

export function ExperiencePath() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const containerEl = pathEl.closest("section");
    if (!containerEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const length = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${length}`;
    pathEl.style.strokeDashoffset = `${length}`;

    let rafId = 0;
    let inView = false;

    const updateDash = () => {
      rafId = 0;
      if (!inView) return;

      const rect = containerEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const startTop = vh * 0.65;
      const endBottom = vh * 0.75;
      const total = Math.max(rect.height + startTop - endBottom, 1);
      const progress = Math.min(1, Math.max(0, (startTop - rect.top) / total));

      pathEl.style.strokeDashoffset = `${length * (1 - progress)}`;
    };

    const schedule = () => {
      if (rafId === 0 && inView) {
        rafId = window.requestAnimationFrame(updateDash);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) schedule();
      },
      { threshold: 0 }
    );
    observer.observe(containerEl);

    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 520"
      fill="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      preserveAspectRatio="none"
    >
      <path
        d="M 140 120 C 440 120, 480 390, 820 390"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
      />
      <path
        ref={pathRef}
        d="M 140 120 C 440 120, 480 390, 820 390"
        stroke="url(#journey-grad)"
        strokeWidth="1.5"
      />
      <defs>
        <linearGradient id="journey-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
