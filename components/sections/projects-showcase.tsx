import { ArrowRight, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { SystemPreviewProject } from "@/components/projects/system-preview";
import { Magnetic } from "@/components/ui/magnetic";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { projects } from "@/data/projects";

const SystemPreview = dynamic(() =>
  import("@/components/projects/system-preview").then(
    (mod) => mod.SystemPreview
  )
);

export function ProjectsShowcase() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full overflow-x-clip px-6 py-20 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
          02 — Selected Works
        </p>
        <h2
          id="projects-heading"
          className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-5xl"
        >
          Systems engineered from{" "}
          <span className="font-serif font-normal italic text-[#c4c9d4]">
            first principles
          </span>
          .
        </h2>
      </div>

      {/* Unified Editorial Showcase Across All Projects */}
      <div className="space-y-28 sm:space-y-36">
        {projects.map((project, idx) => {
          const isWashQueue = project.slug === "washqueue";
          const reverseLayout = idx % 2 === 1;

          const previewProject: SystemPreviewProject = {
            slug: project.slug,
            name: project.name,
            category: project.category,
            status: project.status,
            technologies: project.technologies.slice(0, 4),
            links: { live: project.links.live },
            previewKind: project.previewKind,
            iframeDefault: project.iframeDefault,
            previewModules: project.previewModules?.slice(0, 1).map((m) => ({
              kind: m.kind,
            })),
            architectureLayers: project.architectureLayers.slice(0, 4).map((l) => ({
              layer: l.layer,
              responsibility: l.responsibility,
            })),
          };

          return (
            <RevealOnScroll key={project.slug}>
              <article
                aria-labelledby={`project-${project.slug}-title`}
                className="editorial-project-stage grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Stage */}
                <div
                  className={`order-2 min-w-0 lg:col-span-7 ${
                    reverseLayout && !isWashQueue ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative">
                    <SystemPreview project={previewProject} />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 -left-2 h-6 w-6 border-t border-l border-white/20"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -bottom-2 h-6 w-6 border-r border-b border-white/20"
                    />
                  </div>
                </div>

                {/* Editorial Narrative (Pure Server-Rendered HTML) */}
                <div
                  className={`order-1 min-w-0 lg:col-span-5 ${
                    reverseLayout && !isWashQueue ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-3xl italic text-primary">
                      {project.index}
                    </span>
                    <span className="text-sm tracking-wide text-[#8b92a1]">
                      {isWashQueue ? "Primary Showcase · Live" : project.category}
                    </span>
                  </div>

                  <h3
                    id={`project-${project.slug}-title`}
                    data-cursor="editorial"
                    className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-4xl lg:text-5xl"
                  >
                    {project.name}
                  </h3>

                  <p className="mt-2 font-serif text-xl italic text-[#c4c9d4]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
                    {project.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[15px] text-[#d1d5db] sm:text-base">
                    {project.highlights.slice(0, 5).map((highlight) => (
                      <li key={highlight} className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="h-px w-3 shrink-0 bg-primary/70"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm leading-relaxed text-[#8b92a1]">
                    {project.technologies.join(" · ")}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-base">
                    <Magnetic strength={0.18}>
                      <Link
                        href={`/projects/${project.slug}`}
                        data-cursor="project"
                        data-cursor-label="VIEW"
                        className="editorial-link font-medium text-[#f5f6fa]"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 text-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    </Magnetic>

                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[#a1a7b3] hover:text-[#f5f6fa]"
                      >
                        <span>Live Platform</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    {project.links.github ? (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[#a1a7b3] hover:text-[#f5f6fa]"
                      >
                        <span>Source</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
