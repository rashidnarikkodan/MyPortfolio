import { siteConfig } from "@/config/site";
import { aboutContent, educationEntries, experiences } from "@/data/experience";
import {
  getProjectBySlug,
  projects,
  washqueueArchitectureLayers,
} from "@/data/projects";
import { parseCommandInput, splitChainedCommands } from "@/lib/terminal/parser";
import { findCommand, HOME_DIR } from "@/lib/terminal/registry";
import type { TerminalOutputLine } from "@/lib/terminal/types";

export interface WebMcpToolSchema {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
  additionalProperties: false;
}

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: WebMcpToolSchema;
  annotations?: {
    readOnlyHint?: boolean;
  };
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

export interface ModelContextApi {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
  provideContext?: (context: { tools: WebMcpToolDefinition[] }) => void;
  clearContext?: () => void;
}

const PROJECT_SLUGS = projects.map((project) => project.slug);
const SECTION_IDS = [
  "hero",
  "projects",
  "experience",
  "architecture",
  "expertise",
  "about",
  "contact",
] as const;
const ARCHITECTURE_LAYER_IDS = washqueueArchitectureLayers.map(
  (layer) => layer.id
);

interface RegistrationContext {
  getPathname: () => string;
  navigate: (path: string) => void;
  scrollTo: (target: string | number) => void;
}

export function registerPortfolioWebMcp(
  modelContext: ModelContextApi,
  ctx: RegistrationContext
): () => void {
  const tools: WebMcpToolDefinition[] = [
    {
      name: "get_portfolio_profile",
      description:
        "Return Rashid Narikkodan's full-stack developer profile, contact channels, resume URL, professional experience, education, and technical skills.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: () => ({
        name: siteConfig.name,
        role: siteConfig.role,
        tagline: siteConfig.tagline,
        location: siteConfig.location,
        availability: siteConfig.availability,
        email: siteConfig.email,
        phone: siteConfig.phone,
        links: {
          website: siteConfig.url,
          whatsapp: siteConfig.whatsapp,
          github: siteConfig.github,
          linkedin: siteConfig.linkedin,
          x: siteConfig.x,
          instagram: siteConfig.instagram,
          leetcode: siteConfig.leetcode,
          resumePdf: `${siteConfig.url}${siteConfig.resumePath}`,
        },
        about: aboutContent,
        experience: experiences,
        education: educationEntries,
        technicalSkills: siteConfig.technicalSkills,
      }),
    },
    {
      name: "list_projects",
      description:
        "List portfolio engineering projects with optional tier ('main' or 'mini') or technology keyword filter.",
      inputSchema: {
        type: "object",
        properties: {
          tier: {
            type: "string",
            enum: ["main", "mini"],
            description: "Optional project tier filter.",
          },
          technology: {
            type: "string",
            description:
              "Optional case-insensitive technology substring filter (e.g. 'TypeScript', 'Redis', 'React').",
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (input) => {
        const tier =
          typeof input.tier === "string" ? input.tier.trim().toLowerCase() : "";
        const tech =
          typeof input.technology === "string"
            ? input.technology.trim().toLowerCase()
            : "";

        const filtered = projects.filter((project) => {
          if (tier && project.tier !== tier) return false;
          if (
            tech &&
            !project.technologies.some((item) =>
              item.toLowerCase().includes(tech)
            )
          ) {
            return false;
          }
          return true;
        });

        return {
          count: filtered.length,
          projects: filtered.map((project) => ({
            slug: project.slug,
            name: project.name,
            subtitle: project.subtitle,
            tier: project.tier,
            category: project.category,
            status: project.status,
            summary: project.summary,
            technologies: project.technologies,
            highlights: project.highlights,
            caseStudyPath: `/projects/${project.slug}`,
            links: project.links,
          })),
        };
      },
    },
    {
      name: "get_project_case_study",
      description:
        "Retrieve the complete engineering case study, architecture layers, technology decisions, and challenges for a specific portfolio project.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            enum: PROJECT_SLUGS,
            description: "Project slug identifier.",
          },
        },
        required: ["slug"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: (input) => {
        const slug = typeof input.slug === "string" ? input.slug : "";
        const project = getProjectBySlug(slug);
        if (!project) {
          return {
            error: `Unknown project slug '${slug}'. Valid slugs: ${PROJECT_SLUGS.join(", ")}`,
          };
        }
        return project;
      },
    },
    {
      name: "inspect_washqueue_architecture",
      description:
        "Switch to and return a specific WashQueue system architecture subsystem (booking-engine, realtime-state, rag-assistant, or cloud-delivery).",
      inputSchema: {
        type: "object",
        properties: {
          layerId: {
            type: "string",
            enum: ARCHITECTURE_LAYER_IDS,
            description: "WashQueue architecture subsystem ID.",
          },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const layerId =
          typeof input.layerId === "string" && input.layerId.length > 0
            ? input.layerId
            : washqueueArchitectureLayers[0].id;
        const layer = washqueueArchitectureLayers.find(
          (item) => item.id === layerId
        );
        if (!layer) {
          return {
            error: `Unknown layerId '${layerId}'. Valid IDs: ${ARCHITECTURE_LAYER_IDS.join(", ")}`,
          };
        }

        if (ctx.getPathname() === "/") {
          window.dispatchEvent(
            new CustomEvent("select-washqueue-layer", {
              detail: { layerId: layer.id },
            })
          );
          ctx.scrollTo("#architecture");
        }

        return layer;
      },
    },
    {
      name: "navigate_to_section",
      description:
        "Scroll or navigate to a specific section on the portfolio homepage.",
      inputSchema: {
        type: "object",
        properties: {
          section: {
            type: "string",
            enum: [...SECTION_IDS],
            description: "Target section ID on the homepage.",
          },
        },
        required: ["section"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const section =
          typeof input.section === "string" ? input.section : "hero";
        if (!SECTION_IDS.includes(section as (typeof SECTION_IDS)[number])) {
          return {
            error: `Invalid section '${section}'. Valid sections: ${SECTION_IDS.join(", ")}`,
          };
        }

        if (ctx.getPathname() === "/") {
          ctx.scrollTo(`#${section}`);
        } else {
          ctx.navigate(`/#${section}`);
        }

        return { navigatedTo: `/#${section}` };
      },
    },
    {
      name: "open_project_case_study",
      description:
        "Navigate the browser to a project's dedicated case study route.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            enum: PROJECT_SLUGS,
            description: "Project slug identifier.",
          },
        },
        required: ["slug"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const slug = typeof input.slug === "string" ? input.slug : "";
        const project = getProjectBySlug(slug);
        if (!project) {
          return {
            error: `Unknown project slug '${slug}'. Valid slugs: ${PROJECT_SLUGS.join(", ")}`,
          };
        }
        ctx.navigate(`/projects/${project.slug}`);
        return { navigatedTo: `/projects/${project.slug}` };
      },
    },
    {
      name: "run_terminal_command",
      description:
        "Execute a safe portfolio terminal command (e.g. 'help', 'projects list', 'skills', 'experience', 'whoami', 'contact') and return structured output.",
      inputSchema: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: "Portfolio terminal command string to execute.",
          },
        },
        required: ["command"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false },
      execute: async (input) => {
        const raw = typeof input.command === "string" ? input.command : "help";
        let virtualCwd = HOME_DIR;

        const runChain = async (rawCmd: string): Promise<TerminalOutputLine[]> => {
          const collected: TerminalOutputLine[] = [];
          for (const segment of splitChainedCommands(rawCmd)) {
            const parsed = parseCommandInput(segment);
            if (!parsed.command) continue;

            const def = findCommand(parsed.command);
            if (!def) {
              collected.push({
                text: `Command not found: '${parsed.command}'. Try 'help'.`,
                tone: "error",
              });
              break;
            }

            const lines = await def.execute(parsed.args, {
              cwd: virtualCwd,
              setCwd: (nextPath) => {
                virtualCwd = nextPath;
              },
              navigateSection: (sectionId) => {
                if (ctx.getPathname() === "/") {
                  ctx.scrollTo(`#${sectionId}`);
                } else {
                  ctx.navigate(`/#${sectionId}`);
                }
              },
              navigateRoute: (path) => ctx.navigate(path),
              openExternal: (url) =>
                window.open(url, "_blank", "noopener,noreferrer"),
              copyToClipboard: async (value) => {
                try {
                  await navigator.clipboard.writeText(value);
                  return true;
                } catch {
                  return false;
                }
              },
              clearScreen: () => undefined,
              closeTerminal: () => undefined,
              getCommandHistory: () => [rawCmd],
              runCommand: async (nested) => {
                const nestedLines = await runChain(nested);
                collected.push(...nestedLines);
              },
              currentPathname: ctx.getPathname(),
            });

            if (lines && lines.length > 0) {
              collected.push(...lines);
              if (lines.some((l) => l.tone === "error")) {
                break;
              }
            }
          }
          return collected;
        };

        const lines = await runChain(raw);
        if (lines.length === 1 && lines[0].tone === "error" && lines[0].text.startsWith("Command not found")) {
          return {
            ok: false,
            error: lines[0].text,
          };
        }

        return {
          ok: true,
          command: raw,
          cwd: virtualCwd,
          output: lines.map((line) => ({
            label: line.label ?? null,
            text:
              line.interactiveItems && line.interactiveItems.length > 0
                ? line.interactiveItems
                    .map((item) =>
                      item.permissions
                        ? `${item.permissions} ${item.label} ${item.meta ?? ""}`.trim()
                        : item.label
                    )
                    .join("  ")
                : line.text,
          })),
        };
      },
    },
  ];

  const registeredNames: string[] = [];

  try {
    if (typeof modelContext.registerTool === "function") {
      for (const tool of tools) {
        modelContext.registerTool(tool);
        registeredNames.push(tool.name);
      }
    } else if (typeof modelContext.provideContext === "function") {
      modelContext.provideContext({ tools });
    }
  } catch {
    // Gracefully ignore browser WebMCP registration failures
  }

  return () => {
    try {
      if (typeof modelContext.unregisterTool === "function") {
        for (const name of registeredNames) {
          modelContext.unregisterTool(name);
        }
      } else if (typeof modelContext.clearContext === "function") {
        modelContext.clearContext();
      }
    } catch {
      // Ignore cleanup errors
    }
  };
}
