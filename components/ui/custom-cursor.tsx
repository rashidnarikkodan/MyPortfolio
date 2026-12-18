"use client";

import { useEffect, useRef, useState } from "react";

const TRAIL_COUNT = 10;

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const headRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      setEnabled(true);
      document.documentElement.classList.add("custom-cursor-active");
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const points = Array.from({ length: TRAIL_COUNT + 1 }, () => ({
      x: -100,
      y: -100,
    }));

    let rafId = 0;
    let active = false;

    const render = () => {
      if (active) {
        // Head follows pointer immediately with ultra-tight responsiveness
        points[0].x += (target.x - points[0].x) * 0.55;
        points[0].y += (target.y - points[0].y) * 0.55;

        if (headRef.current) {
          headRef.current.style.transform = `translate3d(${points[0].x}px, ${points[0].y}px, 0) translate(-50%, -50%)`;
        }

        // Each trailing dot chases the previous dot, tapering in size & opacity
        for (let i = 1; i <= TRAIL_COUNT; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const ease = Math.max(0.24, 0.48 - i * 0.022);
          curr.x += (prev.x - curr.x) * ease;
          curr.y += (prev.y - curr.y) * ease;

          const dotEl = dotsRef.current[i - 1];
          if (dotEl) {
            const dist = Math.hypot(prev.x - curr.x, prev.y - curr.y);
            const speedFade = Math.min(1, dist / 2.2);
            const baseOpacity = Math.max(0.06, 0.72 - i * 0.065);
            dotEl.style.transform = `translate3d(${curr.x}px, ${curr.y}px, 0) translate(-50%, -50%)`;
            dotEl.style.opacity = String(baseOpacity * (0.25 + 0.75 * speedFade));
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleMove = (e: PointerEvent) => {
      if (!active) {
        for (const p of points) {
          p.x = e.clientX;
          p.y = e.clientY;
        }
        active = true;
        setVisible(true);
      }

      target.x = e.clientX;
      target.y = e.clientY;

      if (e.target instanceof Element) {
        setOverInteractive(
          Boolean(
            e.target.closest("a, button, [role='button'], [role='tab'], input, textarea")
          )
        );
      } else {
        setOverInteractive(false);
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      active = false;
      setVisible(false);
    };

    rafId = window.requestAnimationFrame(render);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Tapering tail of shrinking dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, index) => {
        const sizePx = Math.max(1.25, 4.2 - index * 0.32);
        return (
          <div
            key={index}
            ref={(el) => {
              dotsRef.current[index] = el;
            }}
            style={{
              width: `${sizePx}px`,
              height: `${sizePx}px`,
              opacity: 0,
            }}
            className="fixed top-0 left-0 rounded-full bg-[#3b82f6] will-change-transform"
          />
        );
      })}

      {/* Small single primary-color cursor point */}
      <div
        ref={headRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          style={{
            transform: `scale(${pressed ? 0.78 : overInteractive ? 1.35 : 1})`,
          }}
          className="h-[6px] w-[6px] rounded-full bg-[#3b82f6] shadow-[0_0_8px_rgba(59,130,246,0.75)] transition-transform duration-150"
        />
      </div>
    </div>
  );
}
