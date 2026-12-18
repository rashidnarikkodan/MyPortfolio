import { siteConfig } from "@/config/site";
import { educationEntries, experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import type {
  TerminalCommandDefinition,
  TerminalOutputLine,
} from "@/lib/terminal/types";

function formatProjectLines(slug: string): TerminalOutputLine[] {
  const project = projects.find((p) => p.slug === slug);
  if (project) {
    const lines: TerminalOutputLine[] = [
      { text: `${project.name} — ${project.subtitle}`, tone: "accent" },
      { text: project.summary, tone: "default" },
      {
        text: `stack: ${project.technologies.join(", ")}`,
        tone: "muted",
      },
    ];

    if (project.links.live) {
      lines.push({
        text: `live:  ${project.links.live}`,
        tone: "violet",
      });
    }

    return lines;
  }

  return [
    {
      text: `Unknown project '${slug}'. Available: ${projects
        .map((p) => p.slug)
        .join(", ")}`,
      tone: "error",
    },
  ];
}

export const TERMINAL_COMMANDS: TerminalCommandDefinition[] = [
  {
    name: "help",
    description: "Show available commands",
    execute: () => [
      { text: "navigation   home · projects · experience · architecture · skills · about · contact", tone: "default" },
      { text: "projects     projects list · projects <slug> · open <slug>", tone: "default" },
      { text: "technical    skills [languages|frontend|backend|database|architecture|infrastructure|working] · stack", tone: "default" },
      { text: "profile      whoami · experience · education · resume", tone: "default" },
      { text: "external     github · linkedin · leetcode · email", tone: "default" },
      { text: "utilities    help · clear · history · pwd · ls · echo · date · exit", tone: "muted" },
    ],
  },
  {
    name: "exit",
    description: "Close terminal",
    execute: (_args, ctx) => {
      ctx.closeTerminal();
    },
  },
  {
    name: "quit",
    description: "Close terminal",
    execute: (_args, ctx) => {
      ctx.closeTerminal();
    },
  },
  {
    name: "home",
    description: "Scroll to hero section",
    execute: (_args, ctx) => {
      ctx.navigateSection("hero");
    },
  },
  {
    name: "projects",
    description: "Navigate to projects or inspect a project",
    subcommands: ["list", ...projects.map((p) => p.slug)],
    execute: (args, ctx) => {
      const sub = args[0]?.toLowerCase();
      if (!sub) {
        ctx.navigateSection("projects");
        return;
      }

      if (sub === "list") {
        return projects.map((project) => ({
          label: project.index,
          text: `${project.name} — ${project.subtitle}`,
          tone: project.featured ? ("accent" as const) : ("default" as const),
          action: {
            label: "open",
            onTrigger: () => ctx.navigateRoute(`/projects/${project.slug}`),
          },
        }));
      }

      const lines = formatProjectLines(sub);
      const matched = projects.find((p) => p.slug === sub);
      if (matched) {
        lines.push({
          text: `Case study ready: /projects/${matched.slug}`,
          tone: "muted",
          action: {
            label: "open case study",
            onTrigger: () => ctx.navigateRoute(`/projects/${matched.slug}`),
          },
        });
      }
      return lines;
    },
  },
  {
    name: "open",
    description: "Open a project case study",
    subcommands: projects.map((p) => p.slug),
    execute: (args, ctx) => {
      const target = args[0]?.toLowerCase();
      if (!target) {
        return [
          {
            text: `Usage: open <${projects.map((p) => p.slug).join("|")}>`,
            tone: "error",
          },
        ];
      }

      const project = projects.find((p) => p.slug === target);
      if (project) {
        ctx.navigateRoute(`/projects/${project.slug}`);
        return;
      }

      return [
        {
          text: `Project '${target}' not found.`,
          tone: "error",
        },
      ];
    },
  },
  {
    name: "architecture",
    description: "Navigate to WashQueue architecture explorer",
    execute: (_args, ctx) => {
      ctx.navigateSection("architecture");
    },
  },
  {
    name: "skills",
    description: "List technical skills or filter by domain",
    subcommands: [
      "languages",
      "frontend",
      "backend",
      "database",
      "architecture",
      "infrastructure",
      "working",
    ],
    execute: (args, ctx) => {
      const sub = args[0]?.toLowerCase();
      if (!sub) {
        const lines: TerminalOutputLine[] = siteConfig.technicalSkills.map(
          (group) => ({
            label: group.category,
            text: group.items.join(", "),
            tone: "default" as const,
          })
        );
        lines.push({
          text: "Interactive technical skills section",
          tone: "muted",
          action: {
            label: "scroll to section",
            onTrigger: () => ctx.navigateSection("expertise"),
          },
        });
        return lines;
      }

      const group = siteConfig.technicalSkills.find((g) => g.key === sub);
      if (!group) {
        return [
          {
            text: `Unknown skill group '${sub}'. Options: ${siteConfig.technicalSkills
              .map((g) => g.key)
              .join(", ")}`,
            tone: "error",
          },
        ];
      }

      return [
        { text: group.category, tone: "accent" },
        { text: group.items.join(" · "), tone: "default" },
      ];
    },
  },
  {
    name: "stack",
    description: "Show core engineering stack summary",
    execute: () => [
      { text: "Technical Stack", tone: "accent" },
      ...siteConfig.technicalSkills.map((group) => ({
        label: group.category,
        text: group.items.join(", "),
      })),
    ],
  },
  {
    name: "whoami",
    description: "Display developer identity and focus",
    execute: () => [
      { text: `${siteConfig.name} — ${siteConfig.role}`, tone: "accent" },
      { text: `${siteConfig.location} · ${siteConfig.phone}`, tone: "default" },
      { text: siteConfig.tagline, tone: "violet" },
      { text: siteConfig.email, tone: "muted" },
    ],
  },
  {
    name: "experience",
    description: "Display chronological experience and link to section",
    execute: (_args, ctx) => {
      const lines: TerminalOutputLine[] = experiences.map((exp) => ({
        label: exp.period,
        text: `${exp.organization} — ${exp.role} (${exp.employmentType}) · ${exp.location}`,
        tone: "default" as const,
      }));
      lines.push({
        text: "Full chronological journey & education",
        tone: "muted",
        action: {
          label: "scroll to journey",
          onTrigger: () => ctx.navigateSection("experience"),
        },
      });
      return lines;
    },
  },
  {
    name: "education",
    description: "Display education background",
    execute: () =>
      educationEntries.map((edu) => ({
        label: edu.period,
        text: `${edu.program} — ${edu.institution}`,
        tone: edu.id === "brototype" ? ("accent" as const) : ("default" as const),
      })),
  },
  {
    name: "about",
    description: "Navigate to about section",
    execute: (_args, ctx) => {
      ctx.navigateSection("about");
    },
  },
  {
    name: "contact",
    description: "Navigate to contact section",
    execute: (_args, ctx) => {
      ctx.navigateSection("contact");
    },
  },
  {
    name: "resume",
    description: "Open engineering resume PDF",
    execute: (_args, ctx) => {
      ctx.openExternal(siteConfig.resumePath);
      return [
        {
          text: `Opened ${siteConfig.resumePath}`,
          tone: "accent",
          action: {
            label: "open pdf",
            onTrigger: () => ctx.openExternal(siteConfig.resumePath),
          },
        },
      ];
    },
  },
  {
    name: "github",
    description: "Open GitHub profile",
    execute: (_args, ctx) => {
      ctx.openExternal(siteConfig.github);
      return [{ text: `Opened ${siteConfig.github}`, tone: "muted" }];
    },
  },
  {
    name: "linkedin",
    description: "Open LinkedIn profile",
    execute: (_args, ctx) => {
      ctx.openExternal(siteConfig.linkedin);
      return [{ text: `Opened ${siteConfig.linkedin}`, tone: "muted" }];
    },
  },
  {
    name: "leetcode",
    description: "Open LeetCode profile",
    execute: (_args, ctx) => {
      ctx.openExternal(siteConfig.leetcode);
      return [{ text: `Opened ${siteConfig.leetcode}`, tone: "muted" }];
    },
  },
  {
    name: "email",
    description: "Show and copy contact email",
    execute: async (_args, ctx) => {
      const copied = await ctx.copyToClipboard(siteConfig.email);
      return [
        {
          text: `${siteConfig.email} · ${siteConfig.phone}`,
          tone: "accent",
          action: {
            label: "copy email",
            onTrigger: () => {
              void ctx.copyToClipboard(siteConfig.email);
            },
          },
        },
        {
          text: copied
            ? "Copied email address to clipboard."
            : "Use compose mail or copy email above.",
          tone: "muted",
          action: {
            label: "compose mail",
            onTrigger: () => ctx.openExternal(`mailto:${siteConfig.email}`),
          },
        },
      ];
    },
  },
  {
    name: "clear",
    description: "Clear terminal output",
    execute: (_args, ctx) => {
      ctx.clearScreen();
    },
  },
  {
    name: "history",
    description: "Show command history",
    execute: (_args, ctx) => {
      const items = ctx.getCommandHistory();
      if (items.length === 0) {
        return [{ text: "No commands recorded yet.", tone: "muted" }];
      }
      return items.map((cmd, idx) => ({
        label: String(idx + 1).padStart(2, " "),
        text: cmd,
      }));
    },
  },
  {
    name: "pwd",
    description: "Print current virtual portfolio path",
    execute: (_args, ctx) => [
      {
        text:
          ctx.currentPathname === "/"
            ? "/home/rashid/portfolio"
            : `/home/rashid/portfolio${ctx.currentPathname}`,
        tone: "default",
      },
    ],
  },
  {
    name: "ls",
    description: "List portfolio sections and projects",
    execute: () => [
      {
        text: "hero/  projects/  experience/  architecture/  skills/  about/  contact/",
        tone: "accent",
      },
      {
        text: [...projects.map((p) => p.slug), "resume.pdf"].join("  "),
        tone: "default",
      },
    ],
  },
  {
    name: "echo",
    description: "Print text to terminal",
    execute: (args) => [{ text: args.join(" "), tone: "default" }],
  },
  {
    name: "date",
    description: "Print current date and time",
    execute: () => [{ text: new Date().toString(), tone: "default" }],
  },
];

export function findCommand(name: string): TerminalCommandDefinition | undefined {
  return TERMINAL_COMMANDS.find((cmd) => cmd.name === name);
}
