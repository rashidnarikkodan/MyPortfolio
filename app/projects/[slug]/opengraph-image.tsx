import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { getProjectBySlug, projects } from "@/data/projects";

export const dynamic = "force-static";
export const alt = "Project Engineering Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project ? project.name : siteConfig.name;
  const subtitle = project ? project.subtitle : siteConfig.role;
  const category = project ? project.category : "Engineering Case Study";
  const summary = project ? project.summary : siteConfig.description;
  const stack = project
    ? project.technologies.slice(0, 6).join(" · ")
    : "TypeScript · React · Node.js · MongoDB";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#040406",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(59,130,246,0.24), transparent 52%), radial-gradient(circle at 12% 90%, rgba(139,92,246,0.16), transparent 45%)",
          color: "#f5f6fa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: 17,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#3b82f6",
            }}
          >
            {category}
          </span>
          <span style={{ fontSize: 17, color: "#94a3b8" }}>
            {siteConfig.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#f5f6fa",
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontSize: 28,
              color: "#cbd5e1",
              lineHeight: 1.3,
            }}
          >
            {subtitle}
          </span>
          <p
            style={{
              fontSize: 20,
              color: "#94a3b8",
              lineHeight: 1.45,
              marginTop: "6px",
              marginBottom: 0,
              maxWidth: "960px",
            }}
          >
            {summary.length > 165 ? `${summary.slice(0, 162)}...` : summary}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 17,
            color: "#94a3b8",
          }}
        >
          <span>{stack}</span>
          <span style={{ color: "#3b82f6" }}>Case Study</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
