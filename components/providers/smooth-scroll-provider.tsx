"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createContext, type ReactNode, useContext, useEffect, useRef } from "react";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
  setPaused: (paused: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => undefined,
  setPaused: () => undefined,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const handlePause = () => lenis.stop();
    const handleResume = () => lenis.start();

    window.addEventListener("lenis-pause", handlePause);
    window.addEventListener("lenis-resume", handleResume);

    return () => {
      window.removeEventListener("lenis-pause", handlePause);
      window.removeEventListener("lenis-resume", handleResume);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
      return;
    }
    if (typeof target === "string") {
      const id = target.replace(/^\/?#/, "");
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "auto" });
    } else {
      window.scrollTo({ top: target });
    }
  };

  const setPaused = (paused: boolean) => {
    if (!lenisRef.current) return;
    if (paused) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, setPaused }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
