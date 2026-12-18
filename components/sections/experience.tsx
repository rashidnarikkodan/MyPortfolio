import { ArrowUpRight } from "lucide-react";
import { ExperiencePath } from "@/components/sections/experience-path";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { educationEntries, experiences } from "@/data/experience";

export function ExperienceSection() {
  const ducbot = experiences[0];
  const brototype = educationEntries[0];
  const higherSecondary = educationEntries[1];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative w-full overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      <div className="mb-20 max-w-3xl">
        <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
          03 — Professional Journey &amp; Education
        </p>
        <h2
          id="experience-heading"
          className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-5xl"
        >
          From engineering foundations to{" "}
          <span className="font-serif font-normal italic text-[#c4c9d4]">
            production software
          </span>
          .
        </h2>
      </div>

      {/* Spatial Chronological Canvas */}
      <div className="relative">
        <ExperiencePath />

        <div className="relative z-10 space-y-24 lg:space-y-32">
          {/* Milestone I — BROTOTYPE BOOTCAMP & EDUCATION */}
          <RevealOnScroll>
            <article
              aria-labelledby="milestone-brototype-heading"
              className="journey-milestone relative grid gap-8 lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 130"
                  className="pointer-events-none block h-[clamp(4.5rem,11vw,8.5rem)] w-auto select-none"
                >
                  <text
                    x="0"
                    y="108"
                    fill="rgba(255,255,255,0.05)"
                    className="font-display text-[122px] font-bold tracking-[-0.05em]"
                  >
                    2025
                  </text>
                </svg>

                <div className="relative -mt-6 sm:-mt-10">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#a78bfa] uppercase sm:text-sm">
                    {brototype.period} · Intensive Engineering Bootcamp
                  </p>

                  <h3
                    id="milestone-brototype-heading"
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
                      Prior Education:{" "}
                      <span className="text-[#d1d5db]">
                        {higherSecondary.program}
                      </span>
                      , {higherSecondary.institution} ({higherSecondary.period})
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          </RevealOnScroll>

          {/* Milestone II — DUCBOT INNOVATIONS (Full-Time) */}
          <RevealOnScroll>
            <article
              aria-labelledby="milestone-ducbot-heading"
              className="journey-milestone relative grid gap-8 lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7 lg:col-start-6">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 130"
                  className="pointer-events-none block h-[clamp(4.5rem,11vw,8.5rem)] w-auto select-none lg:ml-auto"
                >
                  <text
                    x="420"
                    y="108"
                    textAnchor="end"
                    fill="rgba(139,92,246,0.13)"
                    className="font-display text-[122px] font-bold tracking-[-0.05em]"
                  >
                    2026
                  </text>
                </svg>

                <div className="relative -mt-6 sm:-mt-10">
                  <p className="text-xs font-medium tracking-[0.18em] text-primary-soft uppercase sm:text-sm">
                    {ducbot.period} · {ducbot.employmentType}
                  </p>

                  <h3
                    id="milestone-ducbot-heading"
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
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
