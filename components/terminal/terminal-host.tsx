"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyPortfolioTerminal = dynamic(
  () =>
    import("@/components/terminal/portfolio-terminal").then(
      (mod) => mod.PortfolioTerminal
    ),
  { ssr: false }
);

export function openPortfolioTerminal() {
  window.dispatchEvent(new CustomEvent("open-portfolio-terminal"));
}

export function togglePortfolioTerminal() {
  window.dispatchEvent(new CustomEvent("toggle-portfolio-terminal"));
}

export function PortfolioTerminalHost() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const activate = () => {
      setActivated(true);
    };

    const handleGlobalShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        if (!activated) {
          setActivated(true);
        } else {
          togglePortfolioTerminal();
        }
      }
    };

    window.addEventListener("open-portfolio-terminal", activate);
    window.addEventListener("toggle-portfolio-terminal", activate);
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => {
      window.removeEventListener("open-portfolio-terminal", activate);
      window.removeEventListener("toggle-portfolio-terminal", activate);
      window.removeEventListener("keydown", handleGlobalShortcut);
    };
  }, [activated]);

  if (!activated) {
    return null;
  }

  return <LazyPortfolioTerminal initialOpen />;
}
