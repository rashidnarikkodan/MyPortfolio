"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { educationEntries, experiences } from "@/data/experience";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const ducbot = experiences[0];
  const brototype = educationEntries[0];
  const higherSecondary = educationEntries[1];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.7,
          },
        });
      }

      const milestones = gsap.utils.toArray<HTMLElement>(".journey-milestone");
      milestones.forEach((el) => {
        gsap.from(el, {
          y: 28,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      <div className="mb-20 max-w-3xl">
        <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
          03 — Professional Journey &amp; Education
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-5xl">
          From engineering foundations to{" "}
          <span className="font-serif font-normal italic text-[#c4c9d4]">
            production software
          </span>
          .
        </h2>
      </div>

      {/* Spatial Chronological Canvas */}
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 520"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          preserveAspectRatio="none"
        >
          <path
            d="M 140 120 C 440 120, 480 390, 820 390"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <path
            ref={pathRef}
            d="M 140 120 C 440 120, 480 390, 820 390"
            stroke="url(#journey-grad)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="journey-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 space-y-24 lg:space-y-32">
          {/* Milestone I — BROTOTYPE BOOTCAMP & EDUCATION */}
          <article className="journey-milestone relative grid gap-8 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <span
                aria-hidden="true"
                className="font-display pointer-events-none block text-[clamp(4.5rem,12vw,9.5rem)] leading-[0.82] font-bold tracking-[-0.05em] text-white/[0.045] select-none"
              >
                2025
              </span>

              <div className="relative -mt-6 sm:-mt-10">
                <p className="text-xs font-medium tracking-[0.18em] text-[#a78bfa] uppercase sm:text-sm">
                  {brototype.period} · Intensive Engineering Bootcamp
                </p>

                <h3
                  data-cursor="editorial"
                  className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f5f6fa] sm:text-4xl lg:text-5xl"
                >
                  {brototype.institution}
                </h3>

                <p className="mt-1 font-serif text-xl italic text-[#c4c9d4] sm:text-2xl">
                  {brototype.program}
                </p>

                <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
                  {brototype.details}
                </p>

                {brototype.certificateUrl ? (
                  <div className="mt-5">
                    <a
                      href={brototype.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-sm font-medium text-primary-light hover:text-foreground"
                    >
                      <span>View Bootcamp Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}

                {higherSecondary ? (
                  <p className="mt-6 text-sm text-[#8b92a1] sm:text-[15px]">
                    Prior Education: <span className="text-[#d1d5db]">{higherSecondary.program}</span>,{" "}
                    {higherSecondary.institution} ({higherSecondary.period})
                  </p>
                ) : null}
              </div>
            </div>
          </article>

          {/* Milestone II — DUCBOT INNOVATIONS (Full-Time) */}
          <article className="journey-milestone relative grid gap-8 lg:grid-cols-12">
            <div className="relative lg:col-span-7 lg:col-start-6">
              <span
                aria-hidden="true"
                className="font-display pointer-events-none block text-[clamp(4.5rem,12vw,9.5rem)] leading-[0.82] font-bold tracking-[-0.05em] text-primary/[0.11] select-none lg:text-right"
              >
                2026
              </span>

              <div className="relative -mt-6 sm:-mt-10">
                <p className="text-xs font-medium tracking-[0.18em] text-primary-soft uppercase sm:text-sm">
                  {ducbot.period} · {ducbot.employmentType}
                </p>

                <h3
                  data-cursor="editorial"
                  className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f5f6fa] sm:text-4xl lg:text-5xl"
                >
                  {ducbot.organization}
                </h3>

                <p className="mt-1 font-serif text-xl italic text-[#c4c9d4] sm:text-2xl">
                  {ducbot.role} · {ducbot.location}
                </p>

                <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
                  {ducbot.summary}
                </p>

                <ul className="mt-6 space-y-3 text-[15px] text-[#d1d5db] sm:text-base">
                  {ducbot.responsibilities.map((item) => (
                    <li key={item} className="leading-relaxed">
                      — {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
