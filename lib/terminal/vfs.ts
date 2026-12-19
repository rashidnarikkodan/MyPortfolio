import { siteConfig } from "@/config/site";
import { aboutContent, educationEntries, experiences } from "@/data/experience";
import {
  type ProjectCaseStudy,
  projects,
  washqueueArchitectureLayers,
} from "@/data/projects";
import type { TerminalOutputLine } from "@/lib/terminal/types";

export const HOME_DIR = "/home/rashid";

export type VfsOpenAction =
  | { kind: "section"; sectionId: string }
  | { kind: "route"; path: string }
  | { kind: "external"; url: string };

export interface VfsFileNode {
  kind: "file";
  name: string;
  summary: string;
  binary?: boolean;
  lines: TerminalOutputLine[];
  openAction?: VfsOpenAction;
}

export interface VfsDirNode {
  kind: "dir";
  name: string;
  summary: string;
  children: Record<string, VfsNode>;
  openAction?: VfsOpenAction;
}

export type VfsNode = VfsDirNode | VfsFileNode;

function dir(
  name: string,
  summary: string,
  children: VfsNode[],
  openAction?: VfsOpenAction
): VfsDirNode {
  const map: Record<string, VfsNode> = {};
  for (const child of children) {
    map[child.name] = child;
  }
  return { kind: "dir", name, summary, children: map, openAction };
}

function file(
  name: string,
  summary: string,
  lines: TerminalOutputLine[],
  openAction?: VfsOpenAction,
  binary = false
): VfsFileNode {
  return { kind: "file", name, summary, lines, openAction, binary };
}

function buildProjectDir(project: ProjectCaseStudy): VfsDirNode {
  const readmeLines: TerminalOutputLine[] = [
    { text: `${project.name} — ${project.subtitle}`, tone: "accent" },
    { text: `${project.category} · ${project.status}`, tone: "muted" },
    { text: "", tone: "default" },
    { text: "Overview", tone: "violet" },
    { text: project.overview, tone: "default" },
    { text: "", tone: "default" },
    { text: "Problem Solved", tone: "violet" },
    { text: project.problemSolved, tone: "default" },
  ];

  if (project.links.live) {
    readmeLines.push({ label: "Live", text: project.links.live, tone: "accent" });
  }
  if (project.links.github) {
    readmeLines.push({ label: "Source", text: project.links.github, tone: "default" });
  }

  const featureLines: TerminalOutputLine[] = [
    { text: `${project.name} — Key Highlights`, tone: "accent" },
    ...project.highlights.map((item) => ({ text: `- ${item}`, tone: "default" as const })),
    { text: "", tone: "default" },
    { text: "Personal Contribution", tone: "violet" },
    ...project.personalContribution.map((item) => ({
      text: `- ${item}`,
      tone: "default" as const,
    })),
  ];

  const techLines: TerminalOutputLine[] = [
    { text: `${project.name} — Technology Decisions`, tone: "accent" },
    { text: `Stack: ${project.technologies.join(", ")}`, tone: "muted" },
    ...project.technologyDecisions.map((d) => ({
      label: d.choice,
      text: d.rationale,
      tone: "default" as const,
    })),
  ];

  const archLines: TerminalOutputLine[] = [
    { text: `${project.name} — Architecture`, tone: "accent" },
    { text: project.architectureSummary, tone: "default" },
    ...project.architectureLayers.map((layer) => ({
      label: layer.layer,
      text: `${layer.responsibility} (${layer.stack})`,
      tone: "default" as const,
    })),
    ...(project.slug === "washqueue"
      ? [
          { text: "", tone: "default" as const },
          { text: "Subsystems", tone: "violet" as const },
          ...washqueueArchitectureLayers.map((sub) => ({
            label: `${sub.index} ${sub.title}`,
            text: `${sub.subtitle} — Trade-off: ${sub.tradeOff}`,
            tone: "muted" as const,
          })),
        ]
      : []),
  ];

  const routeAction: VfsOpenAction = {
    kind: "route",
    path: `/projects/${project.slug}`,
  };

  const files: VfsNode[] = [
    file("README.md", project.subtitle, readmeLines, routeAction),
    file("features.txt", `${project.highlights.length} highlights`, featureLines, routeAction),
    file("tech-stack.txt", project.technologies.slice(0, 3).join(", "), techLines, routeAction),
    file("architecture.txt", `${project.architectureLayers.length} layers`, archLines, routeAction),
  ];

  if (project.links.live) {
    files.push(
      file(
        "live.url",
        project.links.live,
        [{ label: "Live URL", text: project.links.live, tone: "accent" }],
        { kind: "external", url: project.links.live }
      )
    );
  }

  return dir(project.slug, `${project.name} (${project.tier})`, files, routeAction);
}

function buildPortfolioVfs(): VfsDirNode {
  const aboutFile = file(
    "about.txt",
    "Engineering background & philosophy",
    [
      { text: aboutContent.headline, tone: "accent" },
      ...aboutContent.paragraphs.map((p) => ({ text: p, tone: "default" as const })),
      ...aboutContent.principles.map((p) => ({
        label: `${p.index} ${p.title}`,
        text: p.detail,
        tone: "muted" as const,
      })),
    ],
    { kind: "section", sectionId: "about" }
  );

  const resumeFile = file(
    "resume.pdf",
    "Rashid Narikkodan Resume (PDF)",
    [
      { text: "Rashid Narikkodan — Resume (PDF)", tone: "accent" },
      { label: "Asset", text: siteConfig.resumePath, tone: "default" },
    ],
    { kind: "external", url: siteConfig.resumePath },
    true
  );

  const skillsDir = dir(
    "skills",
    "Technical skill domains",
    siteConfig.technicalSkills.map((group) =>
      file(
        `${group.key}.txt`,
        group.category,
        [
          { text: group.category, tone: "accent" },
          { text: group.context, tone: "muted" },
          { text: group.items.join(" · "), tone: "default" },
        ],
        { kind: "section", sectionId: "expertise" }
      )
    ),
    { kind: "section", sectionId: "expertise" }
  );

  const projectsDir = dir(
    "projects",
    `${projects.length} featured engineering systems`,
    projects.map(buildProjectDir),
    { kind: "section", sectionId: "projects" }
  );

  const experienceDir = dir(
    "experience",
    "Professional experience timeline",
    [
      ...experiences.map((exp) =>
        file(
          `${exp.id}.txt`,
          `${exp.organization} — ${exp.role}`,
          [
            { text: `${exp.organization} — ${exp.role} (${exp.employmentType})`, tone: "accent" },
            { label: "Period", text: exp.period, tone: "muted" },
            { label: "Location", text: exp.location, tone: "muted" },
            { text: exp.summary, tone: "default" },
            ...exp.responsibilities.map((r) => ({ text: `- ${r}`, tone: "default" as const })),
            { label: "Stack", text: exp.technologies.join(", "), tone: "violet" },
          ],
          { kind: "section", sectionId: "experience" }
        )
      ),
      file(
        "timeline.txt",
        "Chronological summary",
        experiences.map((exp) => ({
          label: exp.period,
          text: `${exp.organization} — ${exp.role} (${exp.employmentType})`,
          tone: "default" as const,
        })),
        { kind: "section", sectionId: "experience" }
      ),
    ],
    { kind: "section", sectionId: "experience" }
  );

  const educationDir = dir(
    "education",
    "Bootcamp & academic background",
    educationEntries.map((edu) =>
      file(
        `${edu.id}.txt`,
        `${edu.institution} — ${edu.program}`,
        [
          { text: `${edu.program} — ${edu.institution}`, tone: "accent" },
          { label: "Period", text: edu.period, tone: "muted" },
          { text: edu.details, tone: "default" },
          ...(edu.certificateUrl
            ? [{ label: "Certificate", text: edu.certificateUrl, tone: "violet" as const }]
            : []),
        ],
        edu.certificateUrl
          ? { kind: "external", url: edu.certificateUrl }
          : { kind: "section", sectionId: "experience" }
      )
    ),
    { kind: "section", sectionId: "experience" }
  );

  const contactDir = dir(
    "contact",
    "Direct channels & social profiles",
    [
      file(
        "info.txt",
        "Email, phone & location",
        [
          { label: "Status", text: siteConfig.availability.status, tone: "accent" },
          { label: "Email", text: siteConfig.email, tone: "violet" },
          { label: "Phone", text: siteConfig.phone, tone: "default" },
          { label: "Location", text: siteConfig.location, tone: "default" },
        ],
        { kind: "section", sectionId: "contact" }
      ),
      file("github.url", siteConfig.github, [{ text: siteConfig.github, tone: "accent" }], {
        kind: "external",
        url: siteConfig.github,
      }),
      file("linkedin.url", siteConfig.linkedin, [{ text: siteConfig.linkedin, tone: "accent" }], {
        kind: "external",
        url: siteConfig.linkedin,
      }),
      file("leetcode.url", siteConfig.leetcode, [{ text: siteConfig.leetcode, tone: "accent" }], {
        kind: "external",
        url: siteConfig.leetcode,
      }),
      file("x.url", siteConfig.x, [{ text: siteConfig.x, tone: "accent" }], {
        kind: "external",
        url: siteConfig.x,
      }),
      file("instagram.url", siteConfig.instagram, [{ text: siteConfig.instagram, tone: "accent" }], {
        kind: "external",
        url: siteConfig.instagram,
      }),
      file("whatsapp.url", siteConfig.whatsapp, [{ text: siteConfig.whatsapp, tone: "accent" }], {
        kind: "external",
        url: siteConfig.whatsapp,
      }),
    ],
    { kind: "section", sectionId: "contact" }
  );

  const rashidHome = dir("rashid", "Rashid Narikkodan portfolio root", [
    aboutFile,
    resumeFile,
    skillsDir,
    projectsDir,
    experienceDir,
    educationDir,
    contactDir,
  ]);

  const homeDir = dir("home", "User home directories", [rashidHome]);
  return dir("/", "Root filesystem", [homeDir]);
}

export const PORTFOLIO_VFS = buildPortfolioVfs();

/**
 * Resolves a Unix-like relative, tilde, or absolute virtual path against `cwd`.
 */
export function resolveVfsPath(rawTarget: string | undefined, cwd: string): string {
  const target = (rawTarget ?? "").trim();
  if (!target || target === "~") {
    return HOME_DIR;
  }

  let baseSegments: string[];
  let relSegments: string[];

  if (target === "~/") {
    return HOME_DIR;
  } else if (target.startsWith("~/")) {
    baseSegments = HOME_DIR.split("/").filter(Boolean);
    relSegments = target.slice(2).split("/").filter(Boolean);
  } else if (target.startsWith("/")) {
    baseSegments = [];
    relSegments = target.split("/").filter(Boolean);
  } else {
    baseSegments = cwd.split("/").filter(Boolean);
    relSegments = target.split("/").filter(Boolean);
  }

  for (const seg of relSegments) {
    if (seg === ".") continue;
    if (seg === "..") {
      baseSegments.pop();
    } else {
      baseSegments.push(seg);
    }
  }

  return baseSegments.length === 0 ? "/" : `/${baseSegments.join("/")}`;
}

export function getVfsNode(absPath: string): VfsNode | undefined {
  if (absPath === "/") return PORTFOLIO_VFS;
  const parts = absPath.split("/").filter(Boolean);
  let cursor: VfsNode = PORTFOLIO_VFS;
  for (const part of parts) {
    if (cursor.kind !== "dir") return undefined;
    const next: VfsNode | undefined = cursor.children[part];
    if (!next) return undefined;
    cursor = next;
  }
  return cursor;
}

export function getChildEntries(dirNode: VfsDirNode): VfsNode[] {
  return Object.values(dirNode.children).sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "dir" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function formatPromptSuffix(cwd: string): string {
  if (cwd === HOME_DIR) return "/";
  if (cwd.startsWith(`${HOME_DIR}/`)) {
    return `/${cwd.slice(HOME_DIR.length + 1)}`;
  }
  return `:${cwd}`;
}

export function estimateFileBytes(node: VfsNode): string {
  if (node.kind === "dir") {
    const count = Object.keys(node.children).length;
    return `${count} ${count === 1 ? "item" : "items"}`;
  }
  if (node.binary) {
    return "PDF";
  }
  const chars = node.lines.reduce((acc, l) => acc + l.text.length + (l.label?.length ?? 0), 0);
  return `${Math.max(128, chars)}B`;
}

export function buildVfsTreeLines(node: VfsNode, absPath: string): TerminalOutputLine[] {
  const lines: TerminalOutputLine[] = [
    {
      text: absPath === "/" ? "/" : `${node.name}${node.kind === "dir" ? "/" : ""}`,
      tone: "accent",
    },
  ];

  if (node.kind !== "dir") {
    return lines;
  }

  const walk = (current: VfsDirNode, prefix: string) => {
    const children = getChildEntries(current);
    children.forEach((child, idx) => {
      const isLast = idx === children.length - 1;
      const branch = isLast ? "└── " : "├── ";
      const suffix = child.kind === "dir" ? "/" : "";
      lines.push({
        text: `${prefix}${branch}${child.name}${suffix}`,
        tone: child.kind === "dir" ? "accent" : "default",
      });
      if (child.kind === "dir") {
        walk(child, `${prefix}${isLast ? "    " : "│   "}`);
      }
    });
  };

  walk(node, "");
  return lines;
}
