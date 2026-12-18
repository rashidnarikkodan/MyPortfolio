import { TERMINAL_COMMANDS } from "@/lib/terminal/registry";
import type { AutocompleteCandidate } from "@/lib/terminal/types";

/**
 * Generates contextual autocomplete candidates only for non-empty input
 * so the terminal never dumps every command at once.
 */
export function getAutocompleteCandidates(rawInput: string): AutocompleteCandidate[] {
  const hasTrailingSpace = /\s$/.test(rawInput);
  const trimmed = rawInput.trimStart().toLowerCase();

  if (!trimmed) {
    return [];
  }

  const parts = trimmed.split(/\s+/);

  // Subcommand completion when a parent command + space (or partial arg) is typed
  if (parts.length >= 2 || (parts.length === 1 && hasTrailingSpace)) {
    const parentName = parts[0];
    const parent = TERMINAL_COMMANDS.find((c) => c.name === parentName);
    if (!parent?.subcommands?.length) {
      return [];
    }

    const subPrefix = parts.length >= 2 ? parts[1] : "";
    return parent.subcommands
      .filter((sub) => sub.startsWith(subPrefix))
      .map((sub) => ({
        value: `${parent.name} ${sub}`,
        hint: `${parent.name} → ${sub}`,
      }));
  }

  // Top-level command matching
  const prefix = parts[0];
  return TERMINAL_COMMANDS.filter((c) => c.name.startsWith(prefix))
    .slice(0, 6)
    .map((c) => ({
      value: c.name,
      hint: c.description,
    }));
}
