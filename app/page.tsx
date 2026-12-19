import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { resolvePortraitSources } from "@/lib/utils/portrait";

const ContactSection = dynamic(() =>
  import("@/components/sections/contact").then((mod) => mod.ContactSection)
);
const TechnicalExpertiseSection = dynamic(() =>
  import("@/components/sections/technical-expertise").then(
    (mod) => mod.TechnicalExpertiseSection
  )
);
const WashQueueExplorer = dynamic(() =>
  import("@/components/sections/washqueue-explorer").then(
    (mod) => mod.WashQueueExplorer
  )
);

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const portrait = resolvePortraitSources();

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: `${siteConfig.name} — ${siteConfig.role}`,
        dateModified: "2026-12-18",
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: "Selected Software Engineering Projects",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${siteConfig.url}/projects/${project.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection portrait={portrait} />
      <Suspense>
        <ProjectsShowcase />
      </Suspense>
      <Suspense>
        <ExperienceSection />
      </Suspense>
      <Suspense>
        <WashQueueExplorer />
      </Suspense>
      <Suspense>
        <TechnicalExpertiseSection />
      </Suspense>
      <AboutSection />
      <Suspense>
        <ContactSection />
      </Suspense>
    </>
  );
}
