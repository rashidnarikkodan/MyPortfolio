"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
} from "react";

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
  const setPaused = useCallback((paused: boolean) => {
    document.documentElement.style.overflow = paused ? "hidden" : "";
  }, []);

  useEffect(() => {
    const handlePause = () => setPaused(true);
    const handleResume = () => setPaused(false);

    window.addEventListener("lenis-pause", handlePause);
    window.addEventListener("lenis-resume", handleResume);

    return () => {
      window.removeEventListener("lenis-pause", handlePause);
      window.removeEventListener("lenis-resume", handleResume);
      document.documentElement.style.overflow = "";
    };
  }, [setPaused]);

  const scrollTo = useCallback((target: string | number) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";

    if (typeof target === "string") {
      const id = target.replace(/^\/?#/, "");
      const el = document.getElementById(id);
      if (el) {
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
        window.scrollTo({ top, behavior });
      }
    } else {
      window.scrollTo({ top: target, behavior });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, setPaused }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
