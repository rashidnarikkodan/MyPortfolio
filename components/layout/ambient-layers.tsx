"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyShaderBackground = dynamic(
  () =>
    import("@/components/canvas/shader-background").then(
      (mod) => mod.ShaderBackground
    ),
  { ssr: false }
);

const LazyClickWave = dynamic(
  () => import("@/components/ui/click-wave").then((mod) => mod.ClickWave),
  { ssr: false }
);

const LazyCustomCursor = dynamic(
  () =>
    import("@/components/ui/custom-cursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

export function AmbientLayers() {
  const [ready, setReady] = useState(false);
  const [enableDesktopEffects, setEnableDesktopEffects] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
    );
    const updateDeviceClass = () => {
      setEnableDesktopEffects(desktopQuery.matches);
    };
    updateDeviceClass();

    const activate = () => setReady(true);
    const idleApi = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    const timerId = window.setTimeout(() => {
      if (typeof idleApi.requestIdleCallback === "function") {
        idleId = idleApi.requestIdleCallback(activate, { timeout: 1200 });
      } else {
        activate();
      }
    }, 350);

    desktopQuery.addEventListener("change", updateDeviceClass);
    return () => {
      desktopQuery.removeEventListener("change", updateDeviceClass);
      if (idleId !== 0 && typeof idleApi.cancelIdleCallback === "function") {
        idleApi.cancelIdleCallback(idleId);
      }
      window.clearTimeout(timerId);
    };
  }, []);

  if (!ready) {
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
    <>
      <LazyShaderBackground />
      {enableDesktopEffects ? (
        <>
          <LazyClickWave />
          <LazyCustomCursor />
        </>
      ) : null}
    </>
  );
}
