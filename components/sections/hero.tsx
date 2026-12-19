"use client";

import { ArrowDown, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { IdentityPortrait } from "@/components/sections/identity-portrait";
import { siteConfig } from "@/config/site";
import type { PortraitSources } from "@/lib/utils/portrait";

interface HeroSectionProps {
  portrait: PortraitSources | null;
}

export function HeroSection({ portrait }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let inView = true;

    const updateParallax = () => {
      rafId = 0;
      if (!inView) return;

      const rect = sectionEl.getBoundingClientRect();
      const height = Math.max(rect.height, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / height));

      if (lineOneRef.current) {
        lineOneRef.current.style.transform = `translate3d(${(-4 * progress).toFixed(2)}%, 0, 0)`;
      }
      if (lineTwoRef.current) {
        lineTwoRef.current.style.transform = `translate3d(${(4 * progress).toFixed(2)}%, 0, 0)`;
      }
      if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform = `translate3d(0, ${(36 * progress).toFixed(1)}px, 0)`;
        portraitWrapRef.current.style.opacity = String(
          Math.max(0.45, 1 - progress * 0.55)
        );
      }
      if (cueRef.current) {
        const cueProgress = Math.min(1, Math.max(0, (progress - 0.12) / 0.26));
        cueRef.current.style.transform = `translate3d(0, ${(12 * cueProgress).toFixed(1)}px, 0)`;
        cueRef.current.style.opacity = String(1 - cueProgress);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === 0 && inView) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) scheduleUpdate();
      },
      { threshold: 0 }
    );
    observer.observe(sectionEl);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip px-6 pt-24 pb-10 sm:px-10 sm:pt-28 sm:pb-12 lg:px-14 xl:px-20"
    >
      {/* Large Atmospheric Right-Side Portrait Behind Monumental Typography */}
      {portrait ? (
        <div
          ref={portraitWrapRef}
          className="pointer-events-none absolute top-0 right-0 z-0 h-[56svh] w-[72vw] will-change-transform sm:h-[68svh] sm:w-[56vw] lg:top-[7.5svh] lg:h-[85svh] lg:w-[44vw] xl:w-[41vw]"
        >
          <IdentityPortrait portrait={portrait} name={siteConfig.name} />
        </div>
      ) : null}

      {/* Top Editorial Lead */}
      <div className="relative z-10 max-w-xl pr-14 sm:pr-0">
        <p className="text-sm tracking-wide text-[#a1a7b3] sm:text-base">
          {siteConfig.role}{" "}
          <span className="font-serif text-base italic text-[#f5f6fa] sm:text-lg">
            — architecture to deployment
          </span>
        </p>
      </div>

      {/* Monumental Asymmetric Naming Design Sitting Cleanly Above Portrait */}
      <div className="relative z-10 my-auto py-8 sm:py-10">
        <h1
          id="hero-heading"
          data-cursor="editorial"
          className="font-display flex flex-col uppercase opacity-100 select-none"
        >
          <span
            ref={lineOneRef}
            className="animate-hero-rise block text-[clamp(2.65rem,12.2vw,10.2rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-[#f5f6fa]"
          >
            Rashid
          </span>

          <span
            ref={lineTwoRef}
            className="animate-hero-rise mt-1 block text-[clamp(1.85rem,9.1vw,8rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-[#d1d5db] [animation-delay:70ms] sm:mt-2 sm:pl-[9vw] lg:pl-[13vw]"
          >
            Narikkodan
          </span>
        </h1>
      </div>

      {/* Bottom Thesis, Links & Scroll Cue */}
      <div className="animate-hero-rise relative z-10 flex flex-col items-start justify-between gap-8 [animation-delay:110ms] lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <p className="text-xl leading-snug font-light text-[#e5e7eb] sm:text-2xl lg:text-[1.75rem]">
            I build{" "}
            <span className="font-serif text-[1.35em] italic text-[#f5f6fa]">
              systems
            </span>
            , not just interfaces.
          </p>

          <p className="mt-4 max-w-xl text-base leading-[1.7] text-[#b4bac6] sm:text-[17px]">
            Specializing in JavaScript, TypeScript, React, Next.js, Node.js,
            Express, and MongoDB—designing atomic booking queues, real-time
            platforms, and production web architectures.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#a1a7b3] sm:gap-x-6 sm:text-base">
            <span className="inline-flex max-w-full items-center gap-2 text-[#f5f6fa]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="editorial-link py-1 break-all sm:break-normal"
              >
                <span>{siteConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copiedEmail ? "Email copied" : `Copy ${siteConfig.email}`
                }
                title={copiedEmail ? "Copied" : "Copy email"}
                className="-m-1.5 inline-flex items-center p-2 text-[#8b92a1] transition-colors hover:text-[#f5f6fa]"
              >
                {copiedEmail ? (
                  <Check
                    className="h-3.5 w-3.5 text-[#10b981]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            </span>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link py-1 hover:text-[#f5f6fa]"
            >
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link py-1 hover:text-[#f5f6fa]"
            >
              <span>LinkedIn</span>
            </a>

            <a
              href={siteConfig.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link py-1 hover:text-[#f5f6fa]"
            >
              <span>LeetCode</span>
            </a>

            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link py-1 hover:text-[#f5f6fa]"
            >
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div ref={cueRef} className="shrink-0">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            aria-label="Scroll to selected works"
            className="group flex items-center gap-3 text-xs tracking-[0.18em] text-[#a1a7b3] uppercase transition-colors hover:text-[#f5f6fa]"
          >
            <span>Scroll</span>
            <span className="relative flex h-8 w-4 items-center justify-center">
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/20 transition-colors group-hover:bg-primary" />
              <ArrowDown
                className="h-3.5 w-3.5 translate-y-1.5 text-primary transition-transform duration-300 group-hover:translate-y-2.5"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
