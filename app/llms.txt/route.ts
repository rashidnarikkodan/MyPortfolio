import { siteConfig } from "@/config/site";
import { educationEntries, experiences } from "@/data/experience";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline}`,
    "",
    `- Role: ${siteConfig.role}`,
    `- Location: ${siteConfig.location}`,
    `- Website: ${siteConfig.url}`,
    `- Email: ${siteConfig.email}`,
    `- GitHub: ${siteConfig.github}`,
    `- LinkedIn: ${siteConfig.linkedin}`,
    `- LeetCode: ${siteConfig.leetcode}`,
    `- Resume PDF: ${siteConfig.url}${siteConfig.resumePath}`,
    "",
    "## Summary",
    siteConfig.description,
    "",
    "## Experience",
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.organization} (${exp.period})`,
      exp.summary,
      ...exp.responsibilities.map((item) => `- ${item}`),
      "",
    ]),
    "## Education",
    ...educationEntries.map(
      (edu) => `- **${edu.program}** — ${edu.institution} (${edu.period}): ${edu.details}`
    ),
    "",
    "## Selected Projects",
    ...projects.flatMap((project) => [
      `### ${project.name} — ${project.subtitle}`,
      `- Case Study: ${siteConfig.url}/projects/${project.slug}`,
      ...(project.links.live ? [`- Live: ${project.links.live}`] : []),
      ...(project.links.github ? [`- Source: ${project.links.github}`] : []),
      `- Stack: ${project.technologies.join(", ")}`,
      `- Summary: ${project.summary}`,
      "",
    ]),
    "## Technical Skills",
    ...siteConfig.technicalSkills.map(
      (group) => `- **${group.category}:** ${group.items.join(", ")}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
