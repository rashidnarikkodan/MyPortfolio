import { siteConfig } from "@/config/site";
import { educationEntries, experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import type {
  TerminalCommandDefinition,
  TerminalInteractiveItem,
  TerminalOutputLine,
  TerminalRuntimeContext,
} from "@/lib/terminal/types";
import {
  buildVfsTreeLines,
  estimateFileBytes,
  getChildEntries,
  getVfsNode,
  HOME_DIR,
  resolveVfsPath,
  type VfsOpenAction,
} from "@/lib/terminal/vfs";

function joinChildPath(parentAbsPath: string, name: string): string {
  return parentAbsPath === "/" ? `/${name}` : `${parentAbsPath}/${name}`;
}

function executeVfsOpenAction(
  action: VfsOpenAction,
  targetLabel: string,
  ctx: TerminalRuntimeContext
): TerminalOutputLine[] {
  if (action.kind === "section") {
    ctx.navigateSection(action.sectionId);
    return [{ text: `Navigated to #${action.sectionId}`, tone: "accent" }];
  }
  if (action.kind === "route") {
    ctx.navigateRoute(action.path);
    return [{ text: `Opened ${action.path}`, tone: "accent" }];
  }
  ctx.openExternal(action.url);
  return [
    {
      text: `Opened ${targetLabel} (${action.url})`,
      tone: "accent",
    },
  ];
}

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

function makeInteractiveNodeItem(
  displayName: string,
  targetAbsPath: string,
  isDir: boolean,
  isOpenOnly: boolean,
  ctx: TerminalRuntimeContext,
  extra?: { permissions?: string; meta?: string }
): TerminalInteractiveItem {
  return {
    label: displayName,
    tone: isDir ? "accent" : isOpenOnly ? "violet" : "default",
    isDir,
    permissions: extra?.permissions,
    meta: extra?.meta,
    onSelect: () => {
      if (isDir) {
        void ctx.runCommand(`cd ${targetAbsPath} && ls`);
      } else if (isOpenOnly) {
        void ctx.runCommand(`open ${targetAbsPath}`);
      } else {
        void ctx.runCommand(`cat ${targetAbsPath}`);
      }
    },
  };
}

export const TERMINAL_COMMANDS: TerminalCommandDefinition[] = [
  {
    name: "help",
    description: "Display available commands and usage",
    execute: () => [
      {
        text: "filesystem   ls [-la] [dir] · pwd · cd [dir|..|/] · cat <file> · open <target> · tree [dir]",
        tone: "default",
      },
      {
        text: "navigation   home · projects · experience · architecture · skills · about · contact",
        tone: "default",
      },
      {
        text: "projects     projects list · projects <slug> · open <slug>",
        tone: "default",
      },
      {
        text: "technical    skills [domain] · stack · experience · education · resume",
        tone: "default",
      },
      {
        text: "external     github · linkedin · leetcode · email",
        tone: "default",
      },
      {
        text: "shell        whoami · history · clear | cls · echo · date · cmd1 && cmd2 · exit",
        tone: "muted",
      },
    ],
  },
  {
    name: "pwd",
    description: "Display the current virtual directory",
    execute: (_args, ctx) => [{ text: ctx.cwd, tone: "default" }],
  },
  {
    name: "cd",
    description: "Navigate into a directory",
    execute: (args, ctx) => {
      const rawTarget = args[0];
      if (args.length > 1) {
        return [{ text: "cd: too many arguments", tone: "error" }];
      }

      const resolved = resolveVfsPath(rawTarget, ctx.cwd);
      const node = getVfsNode(resolved);

      if (!node) {
        return [
          {
            text: `cd: ${rawTarget ?? resolved}: No such file or directory`,
            tone: "error",
          },
        ];
      }

      if (node.kind !== "dir") {
        return [
          {
            text: `cd: ${rawTarget ?? resolved}: Not a directory`,
            tone: "error",
          },
        ];
      }

      ctx.setCwd(resolved);
    },
  },
  {
    name: "ls",
    description: "List directories and files in current or target directory",
    subcommands: ["-la", "-l", "-a"],
    execute: (args, ctx) => {
      let showHidden = false;
      let longFormat = false;
      let pathArg: string | undefined;

      for (const arg of args) {
        if (arg.startsWith("-") && arg.length > 1) {
          for (const flag of arg.slice(1)) {
            if (flag === "a") showHidden = true;
            else if (flag === "l") longFormat = true;
            else {
              return [
                { text: `ls: invalid option -- '${flag}'`, tone: "error" },
              ];
            }
          }
        } else if (!pathArg) {
          pathArg = arg;
        } else {
          return [{ text: `ls: extra operand '${arg}'`, tone: "error" }];
        }
      }

      const targetPath = pathArg ? resolveVfsPath(pathArg, ctx.cwd) : ctx.cwd;
      const node = getVfsNode(targetPath);

      if (!node) {
        return [
          {
            text: `ls: cannot access '${pathArg ?? targetPath}': No such file or directory`,
            tone: "error",
          },
        ];
      }

      if (node.kind === "file") {
        const isOpenOnly = Boolean(node.binary || node.name.endsWith(".url"));
        return [
          {
            text: "",
            interactiveItems: [
              makeInteractiveNodeItem(
                node.name,
                targetPath,
                false,
                isOpenOnly,
                ctx,
                longFormat
                  ? {
                      permissions: "-rw-r--r--",
                      meta: `${estimateFileBytes(node)}  ${node.summary}`,
                    }
                  : undefined
              ),
            ],
          },
        ];
      }

      const children = getChildEntries(node);
      const items: TerminalInteractiveItem[] = [];

      if (showHidden) {
        const parentPath = resolveVfsPath("..", targetPath);
        items.push(
          makeInteractiveNodeItem(".", targetPath, true, false, ctx, {
            permissions: longFormat ? "drwxr-xr-x" : undefined,
            meta: longFormat ? "current directory" : undefined,
          }),
          makeInteractiveNodeItem("..", parentPath, true, false, ctx, {
            permissions: longFormat ? "drwxr-xr-x" : undefined,
            meta: longFormat ? "parent directory" : undefined,
          })
        );
      }

      for (const child of children) {
        const childAbsPath = joinChildPath(targetPath, child.name);
        const isDir = child.kind === "dir";
        const isOpenOnly =
          child.kind === "file" &&
          Boolean(child.binary || child.name.endsWith(".url"));

        items.push(
          makeInteractiveNodeItem(
            isDir ? `${child.name}/` : child.name,
            childAbsPath,
            isDir,
            isOpenOnly,
            ctx,
            longFormat
              ? {
                  permissions: isDir ? "drwxr-xr-x" : "-rw-r--r--",
                  meta: `${estimateFileBytes(child).padEnd(8, " ")}  ${child.summary}`,
                }
              : undefined
          )
        );
      }

      if (items.length === 0) {
        return [{ text: "(empty directory)", tone: "muted" }];
      }

      if (longFormat) {
        return items.map((item) => ({
          text: "",
          interactiveItems: [item],
        }));
      }

      return [{ text: "", interactiveItems: items }];
    },
  },
  {
    name: "cat",
    description: "Display file contents",
    execute: (args, ctx) => {
      const target = args[0];
      if (!target) {
        return [{ text: "cat: missing file operand", tone: "error" }];
      }

      const resolved = resolveVfsPath(target, ctx.cwd);
      const node = getVfsNode(resolved);

      if (!node) {
        return [
          { text: `cat: ${target}: No such file or directory`, tone: "error" },
        ];
      }

      if (node.kind === "dir") {
        return [{ text: `cat: ${target}: Is a directory`, tone: "error" }];
      }

      if (node.binary && node.openAction) {
        const openAction = node.openAction;
        return [
          ...node.lines,
          {
            text: "Binary PDF document",
            tone: "muted",
            action: {
              label: "open pdf",
              onTrigger: () => {
                executeVfsOpenAction(openAction, node.name, ctx);
              },
            },
          },
        ];
      }

      return node.lines;
    },
  },
  {
    name: "open",
    description: "Open the corresponding portfolio content, route, or URL",
    subcommands: projects.map((p) => p.slug),
    execute: (args, ctx) => {
      const target = args[0];
      if (!target) {
        return [
          {
            text: `Usage: open <file|directory|${projects.map((p) => p.slug).join("|")}>`,
            tone: "error",
          },
        ];
      }

      // 1. Check virtual filesystem path first
      const resolved = resolveVfsPath(target, ctx.cwd);
      const node = getVfsNode(resolved);
      if (node) {
        if (node.openAction) {
          return executeVfsOpenAction(node.openAction, node.name, ctx);
        }
        if (node.kind === "dir") {
          ctx.setCwd(resolved);
          return [{ text: `Entered ${resolved}`, tone: "accent" }];
        }
        return node.lines;
      }

      // 2. Fallback to project slugs & portfolio sections anywhere in the shell
      const lowered = target.toLowerCase();
      const project = projects.find((p) => p.slug === lowered);
      if (project) {
        ctx.navigateRoute(`/projects/${project.slug}`);
        return [{ text: `Opened /projects/${project.slug}`, tone: "accent" }];
      }

      const sectionMap: Record<string, string> = {
        hero: "hero",
        home: "hero",
        projects: "projects",
        experience: "experience",
        education: "experience",
        architecture: "architecture",
        skills: "expertise",
        expertise: "expertise",
        about: "about",
        contact: "contact",
      };
      if (sectionMap[lowered]) {
        ctx.navigateSection(sectionMap[lowered]);
        return [{ text: `Navigated to #${sectionMap[lowered]}`, tone: "accent" }];
      }

      if (lowered === "resume" || lowered === "resume.pdf") {
        ctx.openExternal(siteConfig.resumePath);
        return [{ text: `Opened ${siteConfig.resumePath}`, tone: "accent" }];
      }

      return [
        {
          text: `open: ${target}: No such file, directory, or route`,
          tone: "error",
        },
      ];
    },
  },
  {
    name: "tree",
    description: "Display the portfolio virtual directory structure",
    execute: (args, ctx) => {
      const targetArg = args[0];
      const resolved = targetArg ? resolveVfsPath(targetArg, ctx.cwd) : "/";
      const node = getVfsNode(resolved);

      if (!node) {
        return [
          {
            text: `tree: '${targetArg}': No such directory`,
            tone: "error",
          },
        ];
      }

      return buildVfsTreeLines(node, resolved);
    },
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
    name: "cls",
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

export { HOME_DIR };
