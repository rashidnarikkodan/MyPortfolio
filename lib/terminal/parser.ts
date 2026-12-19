import type { ParsedCommand } from "@/lib/terminal/types";

/**
 * Splits a raw command line into sequential segments on `&&` operators outside quotes.
 */
export function splitChainedCommands(raw: string): string[] {
  const segments: string[] = [];
  let current = "";
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      if (ch === quote) quote = null;
      current += ch;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }

    if (ch === "&" && raw[i + 1] === "&") {
      segments.push(current.trim());
      current = "";
      i++;
      continue;
    }

    current += ch;
  }

  const tail = current.trim();
  if (tail.length > 0 || segments.length > 0) {
    segments.push(tail);
  }

  return segments.filter(Boolean);
}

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
