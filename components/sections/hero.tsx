"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { IdentityPortrait } from "@/components/sections/identity-portrait";
import { siteConfig } from "@/config/site";

interface HeroSectionProps {
  portraitSrc: string | null;
}

export function HeroSection({ portraitSrc }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Safe entrance settle: opacity remains 1, no overflow-hidden clipping
      gsap.from([lineOneRef.current, lineTwoRef.current], {
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(bottomRef.current, {
        y: 18,
        duration: 0.8,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Gentle opposing horizontal drift on scroll while keeping text legible
      gsap.to(lineOneRef.current, {
        xPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(lineTwoRef.current, {
        xPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: 36,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      gsap.to(cueRef.current, {
        opacity: 0,
        y: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "12% top",
          end: "38% top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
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
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip px-6 pt-24 pb-10 sm:px-10 sm:pt-28 sm:pb-12 lg:px-14 xl:px-20"
    >
      {/* Large Atmospheric Right-Side Portrait Behind Monumental Typography */}
      {portraitSrc ? (
        <div
          ref={portraitWrapRef}
          className="pointer-events-none absolute top-0 right-0 z-0 h-[56svh] w-[72vw] sm:h-[68svh] sm:w-[56vw] lg:top-[7.5svh] lg:h-[85svh] lg:w-[44vw] xl:w-[41vw]"
        >
          <IdentityPortrait portraitSrc={portraitSrc} name={siteConfig.name} />
        </div>
      ) : null}

      {/* Top Editorial Lead */}
      <div className="relative z-10 max-w-xl">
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
          data-cursor="editorial"
          className="font-display flex flex-col uppercase opacity-100 select-none"
        >
          <span
            ref={lineOneRef}
            className="block text-[clamp(3.2rem,12.5vw,10.2rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-[#f5f6fa]"
          >
            Rashid
          </span>

          <span
            ref={lineTwoRef}
            className="mt-1 block text-[clamp(2.45rem,9.6vw,8rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-[#d1d5db] sm:mt-2 sm:pl-[9vw] lg:pl-[13vw]"
          >
            Narikkodan
          </span>
        </h1>
      </div>

      {/* Bottom Thesis, Links & Scroll Cue */}
      <div
        ref={bottomRef}
        className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
      >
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

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#a1a7b3] sm:text-base">
            <span className="inline-flex items-center gap-2 text-[#f5f6fa]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="editorial-link"
              >
                <span>{siteConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? "Email copied" : `Copy ${siteConfig.email}`}
                title={copiedEmail ? "Copied" : "Copy email"}
                className="inline-flex items-center text-[#8b92a1] transition-colors hover:text-[#f5f6fa]"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#3b82f6]" aria-hidden="true" />
                )}
              </button>
            </span>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#f5f6fa]"
            >
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#f5f6fa]"
            >
              <span>LinkedIn</span>
            </a>

            <a
              href={siteConfig.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#f5f6fa]"
            >
              <span>LeetCode</span>
            </a>

            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-[#f5f6fa]"
            >
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div ref={cueRef} className="shrink-0">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="group flex items-center gap-3 text-xs tracking-[0.18em] text-[#a1a7b3] uppercase transition-colors hover:text-[#f5f6fa]"
          >
            <span>Scroll</span>
            <span className="relative flex h-8 w-4 items-center justify-center">
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/20 transition-colors group-hover:bg-[#3b82f6]" />
              <ArrowDown
                className="h-3.5 w-3.5 translate-y-1.5 text-[#3b82f6] transition-transform duration-300 group-hover:translate-y-2.5"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
