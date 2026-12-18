"use client";

import { SquareTerminal } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { togglePortfolioTerminal } from "@/components/terminal/terminal-host";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Introduction", href: "/#hero" },
  { id: "projects", num: "02", label: "Selected Works", href: "/#projects" },
  { id: "experience", num: "03", label: "Journey", href: "/#experience" },
  { id: "architecture", num: "04", label: "Architecture", href: "/#architecture" },
  { id: "expertise", num: "05", label: "Expertise", href: "/#expertise" },
  { id: "about", num: "06", label: "About", href: "/#about" },
  { id: "contact", num: "07", label: "Contact", href: "/#contact" },
];

export function EdgeNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const [activeId, setActiveId] = useState("hero");
  const [railHovered, setRailHovered] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onTerminalState = (event: Event) => {
      const custom = event as CustomEvent<{ open?: boolean }>;
      setTerminalOpen(Boolean(custom.detail?.open));
    };

    window.addEventListener("portfolio-terminal-state", onTerminalState);
    return () => {
      window.removeEventListener("portfolio-terminal-state", onTerminalState);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const observers: IntersectionObserver[] = [];
    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(ch.id);
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      for (const observer of observers) observer.disconnect();
    };
  }, [isHome]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isHome && href.startsWith("/#")) {
      e.preventDefault();
      scrollTo(href.replace("/", ""));
    }
  };

  return (
    <>
      {/* Top-Right Terminal On/Off Toggle (Always accessible in corner above blurred backdrop) */}
      <div className="no-print fixed top-4 right-4 z-[90] sm:top-6 sm:right-6">
        <button
          type="button"
          onClick={togglePortfolioTerminal}
          aria-pressed={terminalOpen}
          aria-label={
            terminalOpen
              ? "Turn off portfolio terminal"
              : "Turn on portfolio terminal"
          }
          title={
            terminalOpen
              ? "Close terminal (Ctrl+Enter / Esc)"
              : "Open terminal (Ctrl+Enter)"
          }
          className={`group flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-200 ${
            terminalOpen
              ? "border-primary/60 bg-primary/20 text-primary-light shadow-[0_0_28px_rgba(139,92,246,0.42)]"
              : "border-white/[0.08] bg-[#0b0c12]/80 text-[#cbd5e1] backdrop-blur-md hover:border-primary/50 hover:bg-primary/20 hover:text-primary-light hover:shadow-[0_0_24px_rgba(139,92,246,0.34)]"
          }`}
        >
          <SquareTerminal
            className="h-6 w-6 transition-transform duration-200 group-hover:scale-105 sm:h-7 sm:w-7"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Right-Edge Vertical Spatial Progress Filament */}
      {isHome ? (
        <nav
          aria-label="Chapter progress navigation"
          onMouseEnter={() => setRailHovered(true)}
          onMouseLeave={() => setRailHovered(false)}
          className="no-print fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 items-center gap-4 lg:flex xl:right-10"
        >
          <ul className="flex flex-col items-end gap-3.5">
            {CHAPTERS.map((ch) => {
              const active = activeId === ch.id;
              return (
                <li key={ch.id}>
                  <Link
                    href={ch.href}
                    onClick={(e) => handleNav(e, ch.href)}
                    className="group flex items-center gap-3 py-0.5"
                  >
                    <span
                      className={`text-[11px] tracking-wide transition-all duration-300 ${
                        railHovered || active
                          ? "translate-x-0 opacity-100"
                          : "pointer-events-none translate-x-2 opacity-0"
                      } ${
                        active
                          ? "font-medium text-primary-light"
                          : "text-muted group-hover:text-primary-soft"
                      }`}
                    >
                      {ch.label}
                    </span>
                    <span
                      className={`block transition-all duration-300 ${
                        active
                          ? "h-[2px] w-6 bg-primary shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                          : "h-px w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-primary-soft"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            className="relative h-44 w-[2px] overflow-hidden bg-white/[0.12]"
          >
            <motion.div
              style={{ scaleY: reducedMotion ? 1 : scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-primary via-secondary to-secondary-deep"
            />
          </div>
        </nav>
      ) : null}
    </>
  );
}
