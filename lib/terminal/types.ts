export type TerminalTone = "default" | "accent" | "violet" | "muted" | "error";

export interface TerminalAction {
  label: string;
  onTrigger: () => void;
}

export interface TerminalInteractiveItem {
  label: string;
  meta?: string;
  permissions?: string;
  tone?: TerminalTone;
  isDir?: boolean;
  onSelect: () => void;
}

export interface TerminalOutputLine {
  text: string;
  tone?: TerminalTone;
  label?: string;
  action?: TerminalAction;
  interactiveItems?: TerminalInteractiveItem[];
}

export interface TerminalEntry {
  id: string;
  command?: string;
  promptPath?: string;
  isInterrupt?: boolean;
  lines: TerminalOutputLine[];
}

export interface ParsedCommand {
  raw: string;
  command: string;
  args: string[];
  argString: string;
}

export interface TerminalRuntimeContext {
  cwd: string;
  setCwd: (nextPath: string) => void;
  navigateSection: (sectionId: string) => void;
  navigateRoute: (path: string) => void;
  openExternal: (url: string) => void;
  copyToClipboard: (value: string) => Promise<boolean>;
  clearScreen: () => void;
  closeTerminal: () => void;
  getCommandHistory: () => string[];
  runCommand: (commandText: string) => Promise<void>;
  currentPathname: string;
}

export interface TerminalCommandDefinition {
  name: string;
  description: string;
  subcommands?: string[];
  execute: (
    args: string[],
    ctx: TerminalRuntimeContext
  ) => TerminalOutputLine[] | Promise<TerminalOutputLine[]> | void;
}

export interface AutocompleteCandidate {
  value: string;
  hint: string;
}
