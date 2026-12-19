"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SystemPreview } from "@/components/projects/system-preview";
import type { ProjectCaseStudy } from "@/data/projects";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  return (
    <div className="w-full overflow-x-clip px-6 pt-24 pb-20 sm:px-10 sm:pt-28 lg:px-14 xl:px-20">
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4 pr-14 sm:pr-0">
        <Link
          href="/#projects"
          className="editorial-link text-sm text-[#a1a7b3] transition-colors hover:text-[#f5f6fa]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Selected Works</span>
        </Link>
        <span className="text-sm text-[#8b92a1]">
          Case Study {project.index}
        </span>
      </div>

      {/* Editorial Header */}
      <header className="mb-16 max-w-5xl">
        <p className="mb-4 text-sm tracking-wide text-primary">
          {project.category} ·{" "}
          <span className="text-[#10b981]">{project.status}</span>
        </p>

        <h1 className="font-display break-words text-4xl font-bold tracking-[-0.035em] text-[#f5f6fa] sm:text-6xl lg:text-7xl">
          {project.name}
        </h1>
        <p className="mt-3 font-serif text-xl italic text-[#c4c9d4] sm:text-2xl">
          {project.subtitle}
        </p>

        <p className="mt-6 text-base leading-relaxed text-[#a1a7b3] sm:text-lg">
          {project.technologies.join(" · ")}
        </p>

        {project.links.live || project.links.github ? (
          <div className="mt-8 flex flex-wrap items-center gap-8 text-base">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-medium text-[#f5f6fa]"
              >
                <span>Open Live Application</span>
                <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
            ) : null}
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[#c4c9d4] hover:text-[#f5f6fa]"
              >
                <span>Source Code</span>
                <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* Interactive Live Iframe / System Preview */}
      <section className="mb-20">
        <div className="relative">
          <SystemPreview project={project} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 h-6 w-6 border-t border-l border-white/20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-2 h-6 w-6 border-r border-b border-white/20"
          />
        </div>
        {project.previewModules?.[0]?.caption ? (
          <p className="mt-4 text-sm text-[#8b92a1]">
            {project.previewModules[0].caption}
          </p>
        ) : null}
      </section>

      {/* Overview & Problem */}
      <section className="mb-20 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-4 flex items-baseline gap-3">
            <span className="font-serif text-xl italic text-primary">01</span>
            <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
              Project Overview
            </span>
          </h2>
          <p className="text-base leading-[1.75] text-[#d1d5db] sm:text-[17px]">
            {project.overview}
          </p>
        </div>

        <div>
          <h2 className="mb-4 flex items-baseline gap-3">
            <span className="font-serif text-xl italic text-[#7c3aed]">02</span>
            <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
              Problem Being Solved
            </span>
          </h2>
          <p className="text-base leading-[1.75] text-[#d1d5db] sm:text-[17px]">
            {project.problemSolved}
          </p>
        </div>
      </section>

      {/* Personal Contribution */}
      <section className="mb-20 max-w-5xl border-t border-white/[0.08] pt-14">
        <h2 className="mb-6 flex items-baseline gap-3">
          <span className="font-serif text-xl italic text-primary">03</span>
          <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
            Engineering Ownership &amp; Contribution
          </span>
        </h2>
        <ul className="space-y-4 text-base leading-[1.75] text-[#d1d5db] sm:text-[17px]">
          {project.personalContribution.map((item) => (
            <li key={item} className="flex items-baseline gap-3.5">
              <span className="h-px w-4 shrink-0 bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Architecture Layers */}
      <section className="mb-20 border-t border-white/[0.08] pt-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="flex items-baseline gap-3">
            <span className="font-serif text-xl italic text-primary">04</span>
            <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
              System Architecture
            </span>
          </h2>
          {project.slug === "washqueue" ? (
            <Link
              href="/#architecture"
              className="editorial-link text-sm text-primary-light"
            >
              <span>Open Interactive Architecture Explorer</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <p className="mb-10 max-w-4xl text-base leading-[1.75] text-[#a1a7b3] sm:text-[17px]">
          {project.architectureSummary}
        </p>

        <div className="grid gap-10 sm:grid-cols-2 lg:gap-12">
          {project.architectureLayers.map((layer) => (
            <div
              key={layer.layer}
              className="min-w-0 border-l border-white/[0.12] pl-5 sm:pl-6"
            >
              <p className="text-sm text-primary-light">{layer.stack}</p>
              <h3 className="font-display mt-1.5 text-xl font-semibold text-[#f5f6fa]">
                {layer.layer}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#a1a7b3]">
                {layer.responsibility}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Decisions */}
      <section className="mb-20 border-t border-white/[0.08] pt-14">
        <h2 className="mb-8 flex items-baseline gap-3">
          <span className="font-serif text-xl italic text-primary">05</span>
          <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
            Technology Decisions
          </span>
        </h2>
        <div className="divide-y divide-white/[0.08]">
          {project.technologyDecisions.map((decision) => (
            <div
              key={decision.choice}
              className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-8"
            >
              <div className="font-display min-w-0 text-lg font-medium text-[#f5f6fa] sm:col-span-4">
                {decision.choice}
              </div>
              <div className="min-w-0 text-base leading-relaxed text-[#a1a7b3] sm:col-span-8">
                {decision.rationale}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Challenges, Solutions & Trade-offs */}
      <section className="mb-24 border-t border-white/[0.08] pt-14">
        <h2 className="mb-10 flex items-baseline gap-3">
          <span className="font-serif text-xl italic text-primary">06</span>
          <span className="font-display text-2xl font-semibold text-[#f5f6fa]">
            Engineering Challenges, Solutions &amp; Trade-offs
          </span>
        </h2>
        <div className="space-y-14">
          {project.challenges.map((challenge) => (
            <div key={challenge.title}>
              <h3 className="font-display text-xl font-semibold text-[#f5f6fa] sm:text-2xl">
                {challenge.title}
              </h3>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                <div className="min-w-0 border-l border-[#f59e0b]/50 pl-5">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#fbbf24] uppercase">
                    Problem
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#a1a7b3]">
                    {challenge.problem}
                  </p>
                </div>
                <div className="border-l border-[#10b981]/50 pl-5">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#34d399] uppercase">
                    Solution
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#d1d5db]">
                    {challenge.solution}
                  </p>
                </div>
                <div className="border-l border-[#7c3aed]/50 pl-5">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#c4b5fd] uppercase">
                    Trade-off
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#a1a7b3]">
                    {challenge.tradeOff}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Next Case Study Footer */}
      <div className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-12 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8b92a1] uppercase">
            Next Case Study
          </p>
          <p className="font-display mt-2 text-2xl font-semibold text-[#f5f6fa] sm:text-3xl">
            {nextProject.name}{" "}
            <span className="font-serif font-normal italic text-[#a1a7b3]">
              — {nextProject.subtitle}
            </span>
          </p>
        </div>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="editorial-link shrink-0 text-base font-medium text-[#f5f6fa]"
        >
          <span>Explore {nextProject.name}</span>
          <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
