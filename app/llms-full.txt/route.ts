import { siteConfig } from "@/config/site";
import { aboutContent, educationEntries, experiences } from "@/data/experience";
import { projects, washqueueArchitectureLayers } from "@/data/projects";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name} — Complete Engineering Dossier`,
    "",
    `> ${siteConfig.tagline}`,
    "",
    siteConfig.description,
    "",
    `- Website: ${siteConfig.url}`,
    `- Email: ${siteConfig.email}`,
    `- Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsapp})`,
    `- GitHub: ${siteConfig.github}`,
    `- LinkedIn: ${siteConfig.linkedin}`,
    `- X: ${siteConfig.x}`,
    `- Instagram: ${siteConfig.instagram}`,
    `- LeetCode: ${siteConfig.leetcode}`,
    `- Resume PDF: ${siteConfig.url}${siteConfig.resumePath}`,
    "",
    "## About & Engineering Principles",
    ...aboutContent.paragraphs,
    "",
    ...aboutContent.principles.map(
      (p) => `- **${p.index} ${p.title}:** ${p.detail}`
    ),
    "",
    "## Experience",
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.organization} (${exp.period})`,
      exp.summary,
      ...exp.responsibilities.map((item) => `- ${item}`),
      `- Technologies: ${exp.technologies.join(", ")}`,
      "",
    ]),
    "## Education",
    ...educationEntries.map(
      (edu) =>
        `- **${edu.program}** — ${edu.institution} (${edu.period}): ${edu.details}${
          edu.certificateUrl ? ` (${edu.certificateUrl})` : ""
        }`
    ),
    "",
    "## Project Case Studies",
    ...projects.flatMap((project) => [
      `### ${project.index} ${project.name} — ${project.subtitle}`,
      `- URL: ${siteConfig.url}/projects/${project.slug}`,
      `- Category: ${project.category}`,
      ...(project.links.live ? [`- Live: ${project.links.live}`] : []),
      ...(project.links.github ? [`- Source: ${project.links.github}`] : []),
      `- Stack: ${project.technologies.join(", ")}`,
      "",
      `**Overview:** ${project.overview}`,
      "",
      `**Problem Solved:** ${project.problemSolved}`,
      "",
      "**Architecture Layers:**",
      ...project.architectureLayers.map(
        (layer) => `- ${layer.layer} (${layer.stack}): ${layer.responsibility}`
      ),
      "",
      "**Key Challenges & Trade-Offs:**",
      ...project.challenges.map(
        (c) => `- ${c.title}: ${c.solution} (Trade-off: ${c.tradeOff})`
      ),
      "",
    ]),
    "## WashQueue Interactive Architecture Subsystems",
    ...washqueueArchitectureLayers.flatMap((layer) => [
      `### ${layer.index} ${layer.title} (${layer.id})`,
      `${layer.subtitle} — ${layer.summary}`,
      ...layer.flowSteps.map(
        (s) => `- Step ${s.step} [${s.actor}]: ${s.action} -> ${s.guarantee}`
      ),
      `- Trade-off: ${layer.tradeOff}`,
      "",
    ]),
    "## Technical Skills",
    ...siteConfig.technicalSkills.map(
      (group) =>
        `- **${group.category}:** ${group.items.join(", ")} (${group.context})`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
