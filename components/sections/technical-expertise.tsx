"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

export function TechnicalExpertiseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const categories = siteConfig.technicalSkills;
  const activeGroup = categories[activeIndex] ?? categories[0];

  return (
    <section
      id="expertise"
      className="relative w-full px-6 py-24 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Context */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="mb-3 text-xs tracking-[0.22em] text-[#3b82f6] uppercase">
            05 — Technical Skills
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-5xl">
            Full-stack capability{" "}
            <span className="font-serif font-normal italic text-[#c4c9d4]">
              across every layer
            </span>
            .
          </h2>

          <div className="mt-10 border-l border-[#3b82f6]/60 pl-5">
            <p className="text-xs font-medium tracking-wider text-[#8b92a1] uppercase sm:text-sm">
              Selected Domain
            </p>
            <p className="mt-1.5 font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl">
              {activeGroup.category}
            </p>
            <p className="mt-3 text-base leading-[1.7] text-[#a1a7b3]">
              {activeGroup.context}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#d1d5db]">
              {activeGroup.items.join(" · ")}
            </p>
          </div>
        </div>

        {/* Right Interactive Typographic Directory (All 7 Resume Skill Categories) */}
        <div className="lg:col-span-7">
          <ul className="divide-y divide-white/[0.08]">
            {categories.map((group, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={group.key}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full py-5 text-left transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`font-serif text-base italic transition-colors ${
                            active ? "text-[#3b82f6]" : "text-[#8b92a1]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-xl tracking-tight transition-all duration-200 sm:text-2xl lg:text-3xl ${
                            active
                              ? "translate-x-2 text-[#f5f6fa]"
                              : "text-[#9ca3af] group-hover:translate-x-1 group-hover:text-[#d1d5db]"
                          }`}
                        >
                          {group.category}
                        </span>
                      </span>

                      <span
                        className={`hidden text-sm transition-colors sm:inline ${
                          active ? "text-[#93c5fd]" : "text-[#8b92a1]"
                        }`}
                      >
                        {group.items.length} skills
                      </span>
                    </div>

                    <p className="mt-2 pl-9 text-sm leading-relaxed text-[#8b92a1] sm:text-[15px]">
                      {group.items.join(", ")}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
