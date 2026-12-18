import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/projects/case-study-view";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = `/projects/${project.slug}`;
  const fullTitle = `${project.name} — ${project.subtitle}`;

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    keywords: [
      project.name,
      project.category,
      ...project.technologies,
      siteConfig.name,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: fullTitle,
      description: project.summary,
      url: `${siteConfig.url}${canonicalPath}`,
      type: "article",
      siteName: siteConfig.name,
      authors: [siteConfig.name],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  const projectUrl = `${siteConfig.url}/projects/${project.slug}`;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${projectUrl}#software`,
        name: project.name,
        headline: project.subtitle,
        description: project.summary,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        url: projectUrl,
        image: `${projectUrl}/opengraph-image`,
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
        keywords: project.technologies.join(", "),
        ...(project.links.live ? { sameAs: project.links.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Portfolio",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteConfig.url}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyView project={project} nextProject={nextProject} />
    </>
  );
}
