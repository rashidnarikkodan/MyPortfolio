import type { ParsedCommand } from "@/lib/terminal/types";

/**
 * Tokenizes a terminal input string into command name + arguments,
 * respecting single and double quotes without executing any shell syntax.
 */
export function parseCommandInput(raw: string): ParsedCommand {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { raw, command: "", args: [], argString: "" };
  }

  const tokens: string[] = [];
  let current = "";
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }

    if (/\s/.test(ch)) {
      if (current.length > 0) {
        tokens.push(current);
        current = "";
      }
      continue;
    }

    current += ch;
  }

  if (current.length > 0) {
    tokens.push(current);
  }

  const [first = "", ...rest] = tokens;
  const firstSpace = trimmed.indexOf(" ");
  const argString = firstSpace === -1 ? "" : trimmed.slice(firstSpace + 1).trim();

  return {
    raw,
    command: first.toLowerCase(),
    args: rest,
    argString,
  };
}
