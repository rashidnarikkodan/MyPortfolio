import { siteConfig } from "@/config/site";
import { educationEntries, experiences } from "@/data/experience";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline} — ${siteConfig.description}`,
    "",
    "## Profile",
    `- Role: ${siteConfig.role}`,
    `- Status: ${siteConfig.availability.status}`,
    `- Location: ${siteConfig.location}`,
    `- Website: ${siteConfig.url}`,
    `- Email: ${siteConfig.email}`,
    `- Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsapp})`,
    `- GitHub: ${siteConfig.github}`,
    `- LinkedIn: ${siteConfig.linkedin}`,
    `- X: ${siteConfig.x}`,
    `- Instagram: ${siteConfig.instagram}`,
    `- LeetCode: ${siteConfig.leetcode}`,
    `- Resume PDF: ${siteConfig.url}${siteConfig.resumePath}`,
    `- Full Agent Reference: ${siteConfig.url}/llms-full.txt`,
    "",
    "## Page Sections",
    ...siteConfig.navigation.map(
      (item) => `- [${item.label}](${siteConfig.url}${item.href})`
    ),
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
      (edu) =>
        `- **${edu.program}** — ${edu.institution} (${edu.period}): ${edu.details}`
    ),
    "",
    "## Selected Projects",
    ...projects.map(
      (project) =>
        `- [${project.name}](${siteConfig.url}/projects/${project.slug}): ${project.subtitle} (${project.technologies.slice(0, 5).join(", ")})${
          project.links.live ? ` — Live: ${project.links.live}` : ""
        }`
    ),
    "",
    "## Technical Capabilities",
    ...siteConfig.technicalSkills.map(
      (group) => `- **${group.category}:** ${group.items.join(", ")}`
    ),
    "",
    "## Interactive Terminal & WebMCP Tools",
    "When browsing interactively, the page exposes structured WebMCP tools via `navigator.modelContext` (`get_portfolio_profile`, `list_projects`, `get_project_case_study`, `inspect_washqueue_architecture`, `navigate_to_section`, `open_project_case_study`, `run_terminal_command`) and an interactive shell (`Ctrl + Enter` or top-right terminal button).",
    "",
    `For complete architecture diagrams, schemas, and engineering challenges across all projects, read [${siteConfig.url}/llms-full.txt](${siteConfig.url}/llms-full.txt).`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
