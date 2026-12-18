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

export function PortfolioTerminalHost() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setActivated(true);
    };
    window.addEventListener("open-portfolio-terminal", handleOpen);
    return () => {
      window.removeEventListener("open-portfolio-terminal", handleOpen);
    };
  }, []);

  if (!activated) {
    return null;
  }

  return <LazyPortfolioTerminal initialOpen />;
}
