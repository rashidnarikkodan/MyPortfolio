import { aboutContent } from "@/data/experience";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full overflow-hidden px-6 py-24 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      {/* Subtle Violet/Purple Editorial Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-24 h-80 w-80 rounded-full bg-primary/[0.08] blur-3xl"
      />

      <div className="relative mb-14">
        <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
          06 — About
        </p>
        <h2 id="about-heading" className="sr-only">
          About {aboutContent.headline}
        </h2>
      </div>

      {/* Magazine Editorial Spread */}
      <div className="relative grid gap-14 lg:grid-cols-12">
        {/* Pull-Quote Column */}
        <div className="lg:col-span-5">
          <div className="border-l-2 border-primary/70 pl-6">
            <blockquote
              data-cursor="editorial"
              className="font-serif text-3xl leading-[1.15] italic text-foreground sm:text-4xl lg:text-[2.75rem]"
            >
              &ldquo;Architecture before aesthetics;{" "}
              <span className="text-primary-light">
                correctness at every system boundary
              </span>
              .&rdquo;
            </blockquote>

            <p className="mt-6 text-xs tracking-[0.18em] text-primary-soft/80 uppercase sm:text-sm">
              Engineering Philosophy — Rashid Narikkodan
            </p>
          </div>
        </div>

        {/* Two-Column Editorial Narrative + Open Numbered Index */}
        <div className="space-y-14 lg:col-span-7">
          <div className="grid gap-8 sm:grid-cols-2">
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.75] text-copy-secondary sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-8 border-t border-primary/20 pt-10 sm:grid-cols-2">
            {aboutContent.principles.map((principle) => (
              <div
                key={principle.index}
                className="group border-l border-primary/25 pl-4 transition-colors hover:border-primary"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-xl italic text-primary transition-colors group-hover:text-primary-light">
                    {principle.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary-light">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-copy-secondary sm:text-base">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
