import { aboutContent } from "@/data/experience";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full px-6 py-24 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      <div className="mb-14">
        <p className="mb-3 text-xs tracking-[0.22em] text-[#3b82f6] uppercase">
          06 — About
        </p>
      </div>

      {/* Magazine Editorial Spread */}
      <div className="grid gap-14 lg:grid-cols-12">
        {/* Pull-Quote Column */}
        <div className="lg:col-span-5">
          <blockquote
            data-cursor="editorial"
            className="font-serif text-3xl leading-[1.15] italic text-[#f5f6fa] sm:text-4xl lg:text-[2.75rem]"
          >
            &ldquo;Architecture before aesthetics; correctness at every system
            boundary.&rdquo;
          </blockquote>

          <p className="mt-6 text-sm tracking-wider text-[#8b92a1] uppercase">
            Engineering Philosophy — Rashid Narikkodan
          </p>
        </div>

        {/* Two-Column Editorial Narrative + Open Numbered Index */}
        <div className="space-y-14 lg:col-span-7">
          <div className="grid gap-8 sm:grid-cols-2">
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.75] text-[#a1a7b3] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-8 border-t border-white/[0.08] pt-10 sm:grid-cols-2">
            {aboutContent.principles.map((principle) => (
              <div key={principle.index}>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-xl italic text-[#3b82f6]">
                    {principle.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#f5f6fa]">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#a1a7b3] sm:text-base">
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
