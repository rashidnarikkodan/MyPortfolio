"use client";

import { ArrowUpRight, Terminal, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { openPortfolioTerminal } from "@/components/terminal/portfolio-terminal";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/config/site";
import { mainProjects } from "@/data/projects";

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

  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [railHovered, setRailHovered] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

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

  useEffect(() => {
    if (!curtainOpen) return;

    window.dispatchEvent(new CustomEvent("lenis-pause"));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCurtainOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.dispatchEvent(new CustomEvent("lenis-resume"));
    };
  }, [curtainOpen]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setCurtainOpen(false);
    if (isHome && href.startsWith("/#")) {
      e.preventDefault();
      scrollTo(href.replace("/", ""));
    }
  };

  return (
    <>
      {/* Minimal Top-Right Essential Controls Only (No logo, no repeated name, no borders) */}
      <div className="no-print fixed top-6 right-6 z-40 flex items-center gap-6 sm:top-8 sm:right-10 lg:right-14">
        <Magnetic strength={0.18}>
          <button
            type="button"
            onClick={openPortfolioTerminal}
            aria-label="Open portfolio terminal"
            className="flex items-center text-[#a1a7b3] transition-colors hover:text-[#3b82f6]"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </button>
        </Magnetic>

        <Magnetic strength={0.2}>
          <button
            type="button"
            onClick={() => setCurtainOpen(true)}
            aria-expanded={curtainOpen}
            aria-label="Open navigation index"
            className="text-xs font-medium tracking-[0.2em] text-[#d1d5db] uppercase transition-colors hover:text-[#f5f6fa]"
          >
            Index
          </button>
        </Magnetic>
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
                      } ${active ? "text-[#f5f6fa]" : "text-[#6e7482] group-hover:text-[#a1a7b3]"}`}
                    >
                      {ch.label}
                    </span>
                    <span
                      className={`block h-px transition-all duration-300 ${
                        active
                          ? "w-5 bg-[#3b82f6]"
                          : "w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            className="relative h-44 w-px overflow-hidden bg-white/[0.12]"
          >
            <motion.div
              style={{ scaleY: reducedMotion ? 1 : scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#3b82f6] via-[#7c3aed] to-[#10b981]"
            />
          </div>
        </nav>
      ) : null}

      {/* Full-Screen Editorial Navigation Curtain */}
      <AnimatePresence>
        {curtainOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation index"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0.9 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0.9 }
            }
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#040406]/96 px-6 py-8 backdrop-blur-xl sm:px-12 lg:px-20"
          >
            <div className="flex items-center justify-end gap-6">
              <button
                type="button"
                onClick={() => {
                  setCurtainOpen(false);
                  openPortfolioTerminal();
                }}
                aria-label="Open portfolio terminal"
                className="text-[#a1a7b3] transition-colors hover:text-[#3b82f6]"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setCurtainOpen(false)}
                aria-label="Close navigation index"
                className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#a1a7b3] uppercase transition-colors hover:text-[#f5f6fa]"
              >
                <span>Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="my-auto grid gap-14 py-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-6 text-xs tracking-[0.22em] text-[#6e7482] uppercase">
                  Sections
                </p>
                <ul className="space-y-2">
                  {CHAPTERS.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + idx * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNav(e, item.href)}
                        className="group flex items-baseline gap-5 py-1 text-3xl font-semibold tracking-tight text-[#a1a7b3] transition-colors hover:text-[#f5f6fa] sm:text-5xl"
                      >
                        <span className="font-serif text-lg italic text-[#3b82f6] transition-transform duration-300 group-hover:translate-x-1">
                          {item.num}
                        </span>
                        <span className="font-display transition-transform duration-300 group-hover:translate-x-3">
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-end gap-10 lg:col-span-5">
                <div>
                  <p className="mb-5 text-xs tracking-[0.22em] text-[#6e7482] uppercase">
                    Case Studies
                  </p>
                  <div className="space-y-5">
                    {mainProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        onClick={() => setCurtainOpen(false)}
                        className="group flex items-baseline justify-between gap-4 py-1 text-[#d1d5db] transition-colors hover:text-[#f5f6fa]"
                      >
                        <div>
                          <span className="font-serif text-2xl italic text-[#f5f6fa] transition-colors group-hover:text-[#3b82f6]">
                            {project.name}
                          </span>
                          <p className="mt-0.5 text-xs text-[#6e7482]">
                            {project.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#6e7482] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f5f6fa]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-xs text-[#a1a7b3]">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#f5f6fa]"
                  >
                    GitHub
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#f5f6fa]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#f5f6fa]"
                  >
                    LeetCode
                  </a>
                  <a
                    href={siteConfig.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link hover:text-[#f5f6fa]"
                  >
                    Resume
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end text-xs text-[#6e7482]">
              <span>Esc to close</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
