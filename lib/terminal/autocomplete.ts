import { TERMINAL_COMMANDS } from "@/lib/terminal/registry";
import type { AutocompleteCandidate } from "@/lib/terminal/types";
import {
  getChildEntries,
  getVfsNode,
  HOME_DIR,
  resolveVfsPath,
} from "@/lib/terminal/vfs";

const PATH_COMMANDS = new Set(["cd", "ls", "cat", "open", "tree"]);

function completeVfsPath(
  cmdPrefix: string,
  cmdName: string,
  rawArg: string,
  cwd: string
): AutocompleteCandidate[] {
  const dirsOnly = cmdName === "cd" || cmdName === "tree";

  // Extract directory portion vs partial child name prefix
  const lastSlash = rawArg.lastIndexOf("/");
  const typedDirPart = lastSlash === -1 ? "" : rawArg.slice(0, lastSlash + 1);
  const partialName = lastSlash === -1 ? rawArg : rawArg.slice(lastSlash + 1);

  const resolvedParent =
    typedDirPart === ""
      ? cwd
      : resolveVfsPath(typedDirPart === "~/" ? HOME_DIR : typedDirPart, cwd);
  const parentNode = getVfsNode(resolvedParent);
  if (!parentNode || parentNode.kind !== "dir") {
    return [];
  }

  let children = getChildEntries(parentNode);
  if (dirsOnly) {
    children = children.filter((node) => node.kind === "dir");
  }

  return children
    .filter((node) => node.name.toLowerCase().startsWith(partialName.toLowerCase()))
    .slice(0, 8)
    .map((node) => {
      const suffix = node.kind === "dir" ? "/" : "";
      return {
        value: `${cmdPrefix}${typedDirPart}${node.name}${suffix}`,
        hint: node.summary,
      };
    });
}

/**
 * Generates contextual command and filesystem path autocomplete candidates
 * only for non-empty input, respecting `&&` command chains and `cwd`.
 */
export function getAutocompleteCandidates(
  rawInput: string,
  cwd = HOME_DIR
): AutocompleteCandidate[] {
  if (!rawInput.trim()) {
    return [];
  }

  // Isolate the active segment after the last `&&`
  const lastAndIdx = rawInput.lastIndexOf("&&");
  const chainPrefix = lastAndIdx === -1 ? "" : rawInput.slice(0, lastAndIdx + 2) + " ";
  const activeSegment =
    lastAndIdx === -1 ? rawInput.trimStart() : rawInput.slice(lastAndIdx + 2).trimStart();

  if (!activeSegment) {
    return [];
  }

  const hasTrailingSpace = /\s$/.test(activeSegment);
  const parts = activeSegment.split(/\s+/);

  if (parts.length === 1 && !hasTrailingSpace) {
    const prefix = parts[0].toLowerCase();
    return TERMINAL_COMMANDS.filter((c) => c.name.startsWith(prefix))
      .slice(0, 6)
      .map((c) => ({
        value: `${chainPrefix}${c.name}`,
        hint: c.description,
      }));
  }

  const cmdName = parts[0].toLowerCase();
  const lastArg = hasTrailingSpace ? "" : parts[parts.length - 1];
  const leadingArgs = hasTrailingSpace
    ? parts.slice(1).join(" ")
    : parts.slice(1, -1).join(" ");
  const cmdPrefix = leadingArgs
    ? `${chainPrefix}${cmdName} ${leadingArgs} `
    : `${chainPrefix}${cmdName} `;

  if (PATH_COMMANDS.has(cmdName)) {
    if (cmdName === "ls" && lastArg.startsWith("-")) {
      return ["-la", "-l", "-a"]
        .filter((flag) => flag.startsWith(lastArg))
        .map((flag) => ({
          value: `${cmdPrefix}${flag}`,
          hint: "ls option",
        }));
    }

    const pathMatches = completeVfsPath(cmdPrefix, cmdName, lastArg, cwd);
    if (pathMatches.length > 0 || cmdName !== "open") {
      return pathMatches;
    }
  }

  // Subcommand completion (`projects <slug>`, `skills <domain>`, `open <slug>`)
  const parent = TERMINAL_COMMANDS.find((c) => c.name === cmdName);
  if (!parent?.subcommands?.length) {
    return [];
  }

  const subPrefix = lastArg.toLowerCase();
  return parent.subcommands
    .filter((sub) => sub.startsWith(subPrefix))
    .slice(0, 8)
    .map((sub) => ({
      value: `${cmdPrefix}${sub}`,
      hint: `${parent.name} → ${sub}`,
    }));
}
