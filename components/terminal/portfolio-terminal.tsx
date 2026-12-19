"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { PromptHeader, TerminalOutput } from "@/components/terminal/terminal-output";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { getAutocompleteCandidates } from "@/lib/terminal/autocomplete";
import { parseCommandInput, splitChainedCommands } from "@/lib/terminal/parser";
import { findCommand } from "@/lib/terminal/registry";
import type {
  TerminalEntry,
  TerminalOutputLine,
  TerminalRuntimeContext,
} from "@/lib/terminal/types";
import { HOME_DIR } from "@/lib/terminal/vfs";

const PROMPT_LABEL = "rashid@portfolio/\n❯";

const WELCOME_ENTRY: TerminalEntry = {
  id: "welcome",
  lines: [
    { text: "rashid@portfolio", tone: "accent" },
    { text: "----------------", tone: "muted" },
    { label: "Name", text: siteConfig.name },
    { label: "Role", text: siteConfig.role },
    { label: "Location", text: siteConfig.location },
    {
      label: "Stack",
      text: "TypeScript · React · Next.js · Node.js · MongoDB · Redis",
    },
    { label: "Projects", text: `${projects.length} indexed` },
    { label: "Email", text: siteConfig.email, tone: "violet" },
  ],
};

export function PortfolioTerminal({ initialOpen = false }: { initialOpen?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();

  const [open, setOpen] = useState(initialOpen);
  const [cwd, setCwdState] = useState<string>(HOME_DIR);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME_ENTRY]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [suggestionIdx, setSuggestionIdx] = useState<number>(0);

  const cwdRef = useRef<string>(HOME_DIR);
  const historyRef = useRef<string[]>([]);
  const draftInputRef = useRef<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const runCommandRef = useRef<(rawText: string) => Promise<void>>(async () => {});

  const setCwd = useCallback((nextPath: string) => {
    cwdRef.current = nextPath;
    setCwdState(nextPath);
  }, []);

  const closeTerminal = useCallback(() => {
    setOpen(false);
  }, []);

  const navigateSection = useCallback(
    (sectionId: string) => {
      closeTerminal();
      if (isHome) {
        window.setTimeout(() => scrollTo(`#${sectionId}`), 60);
      } else {
        router.push(`/#${sectionId}`);
      }
    },
    [closeTerminal, isHome, router, scrollTo]
  );

  const navigateRoute = useCallback(
    (path: string) => {
      closeTerminal();
      router.push(path);
    },
    [closeTerminal, router]
  );

  const openExternal = useCallback((url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const copyToClipboard = useCallback(async (value: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  }, []);

  const clearScreen = useCallback(() => {
    setEntries([]);
  }, []);

  const buildRuntimeContext = useCallback(
    (): TerminalRuntimeContext => ({
      cwd: cwdRef.current,
      setCwd,
      navigateSection,
      navigateRoute,
      openExternal,
      copyToClipboard,
      clearScreen,
      closeTerminal,
      getCommandHistory: () => historyRef.current,
      runCommand: (commandText: string) => runCommandRef.current(commandText),
      currentPathname: pathname,
    }),
    [
      clearScreen,
      closeTerminal,
      copyToClipboard,
      navigateRoute,
      navigateSection,
      openExternal,
      pathname,
      setCwd,
    ]
  );

  const suggestions = useMemo(() => {
    if (historyCursor !== -1) return [];
    return getAutocompleteCandidates(input, cwd);
  }, [cwd, historyCursor, input]);

  const runCommand = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      const startCwd = cwdRef.current;

      setHistoryCursor(-1);
      draftInputRef.current = "";
      setSuggestionIdx(0);
      setInput("");

      if (!trimmed) {
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            command: "",
            promptPath: startCwd,
            lines: [],
          },
        ]);
        return;
      }

      historyRef.current = [...historyRef.current, trimmed];
      setCommandHistory(historyRef.current);

      const segments = splitChainedCommands(trimmed);
      const collectedLines: TerminalOutputLine[] = [];
      let clearedDuringChain = false;

      for (const segment of segments) {
        const parsed = parseCommandInput(segment);
        if (!parsed.command) continue;

        const def = findCommand(parsed.command);
        if (!def) {
          collectedLines.push({
            text: `Command not found: '${parsed.command}'. Type 'help' to see available commands.`,
            tone: "error",
          });
          break;
        }

        if (parsed.command === "clear" || parsed.command === "cls") {
          clearScreen();
          clearedDuringChain = true;
          collectedLines.length = 0;
          continue;
        }

        const result = await def.execute(parsed.args, buildRuntimeContext());
        if (result && result.length > 0) {
          collectedLines.push(...result);
          if (result.some((line) => line.tone === "error")) {
            break;
          }
        }
      }

      if (clearedDuringChain && collectedLines.length === 0) {
        return;
      }

      setEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          command: trimmed,
          promptPath: startCwd,
          lines: collectedLines,
        },
      ]);

      window.setTimeout(() => inputRef.current?.focus(), 0);
    },
    [buildRuntimeContext, clearScreen]
  );

  useEffect(() => {
    runCommandRef.current = runCommand;
  }, [runCommand]);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleToggle = () => setOpen((prev) => !prev);
    window.addEventListener("open-portfolio-terminal", handleOpen);
    window.addEventListener("toggle-portfolio-terminal", handleToggle);
    return () => {
      window.removeEventListener("open-portfolio-terminal", handleOpen);
      window.removeEventListener("toggle-portfolio-terminal", handleToggle);
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("portfolio-terminal-state", { detail: { open } })
    );
  }, [open]);

  useEffect(() => {
    if (!open) return;

    window.dispatchEvent(new CustomEvent("lenis-pause"));
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);

    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTerminal();
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleGlobalKey);
      window.dispatchEvent(new CustomEvent("lenis-resume"));
    };
  }, [closeTerminal, open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Ctrl + L -> clear screen
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setEntries([]);
      return;
    }

    // Ctrl + C -> cancel current input
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
      e.preventDefault();
      const canceled = input;
      setEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          command: canceled,
          promptPath: cwdRef.current,
          isInterrupt: true,
          lines: [],
        },
      ]);
      setInput("");
      setHistoryCursor(-1);
      draftInputRef.current = "";
      setSuggestionIdx(0);
      return;
    }

    // Tab -> autocomplete selected candidate
    if (e.key === "Tab") {
      if (suggestions.length > 0) {
        e.preventDefault();
        const chosen = suggestions[suggestionIdx] ?? suggestions[0];
        if (chosen) {
          setInput(chosen.value);
          setSuggestionIdx(0);
        }
      }
      return;
    }

    // ArrowUp -> navigate autocomplete or command history (preserving draft input)
    if (e.key === "ArrowUp") {
      if (suggestions.length > 0 && historyCursor === -1 && suggestionIdx > 0) {
        e.preventDefault();
        setSuggestionIdx((prev) => prev - 1);
        return;
      }

      if (commandHistory.length === 0) return;
      e.preventDefault();

      if (historyCursor === -1) {
        draftInputRef.current = input;
        const nextCursor = commandHistory.length - 1;
        setHistoryCursor(nextCursor);
        setInput(commandHistory[nextCursor]);
      } else if (historyCursor > 0) {
        const nextCursor = historyCursor - 1;
        setHistoryCursor(nextCursor);
        setInput(commandHistory[nextCursor]);
      }
      return;
    }

    // ArrowDown -> navigate autocomplete or move forward in history (restoring draft)
    if (e.key === "ArrowDown") {
      if (suggestions.length > 0 && historyCursor === -1) {
        e.preventDefault();
        setSuggestionIdx((prev) => (prev + 1) % suggestions.length);
        return;
      }

      if (historyCursor === -1) return;
      e.preventDefault();

      if (historyCursor < commandHistory.length - 1) {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setInput(commandHistory[nextCursor]);
      } else {
        setHistoryCursor(-1);
        setInput(draftInputRef.current);
      }
      return;
    }

    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      void runCommand(input);
    }
  };

  if (!open) {
    return null;
  }

  const activeSuggestionId =
    suggestions.length > 0 ? `terminal-suggestion-${suggestionIdx}` : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio terminal"
      onClick={() => inputRef.current?.focus()}
      className="animate-modal-backdrop no-print fixed inset-0 z-[70] flex h-dvh w-screen flex-col bg-[#040406] font-mono text-sm leading-relaxed text-[#e5e7eb]"
    >
      {/* Full-Screen Terminal Surface */}
      <div
        aria-live="polite"
        className="flex-1 space-y-5 overflow-y-auto px-5 py-6 pr-16 text-[14px] sm:px-10 sm:py-8 sm:pr-20 sm:text-[15px]"
      >
        <TerminalOutput entries={entries} promptLabel={PROMPT_LABEL} />

        <div className="space-y-1 pt-1">
          <PromptHeader cwd={cwd} />
          <div className="flex items-baseline gap-2.5">
            <span className="shrink-0 select-none text-primary-light">❯</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setHistoryCursor(-1);
                setSuggestionIdx(0);
              }}
              onKeyDown={handleInputKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={suggestions.length > 0}
              aria-controls={suggestions.length > 0 ? "terminal-suggestions" : undefined}
              aria-activedescendant={activeSuggestionId}
              aria-label="Terminal command input"
              className="terminal-input min-w-[12ch] flex-1 border-none bg-transparent text-base text-foreground caret-primary outline-none lg:text-[15px]"
            />
          </div>
        </div>

        {/* Minimal inline tab-completion list while typing (no hints) */}
        {suggestions.length > 0 ? (
          <div
            id="terminal-suggestions"
            role="listbox"
            aria-label="Command suggestions"
            className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs sm:text-[13px]"
          >
            {suggestions.map((item, idx) => {
              const active = idx === suggestionIdx;
              return (
                <button
                  key={item.value}
                  id={`terminal-suggestion-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setSuggestionIdx(idx)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setInput(item.value);
                    inputRef.current?.focus();
                  }}
                  className={`py-1 text-left transition-colors sm:py-0 ${
                    active
                      ? "text-primary-light underline underline-offset-4"
                      : "text-[#8b92a1] hover:text-[#e5e7eb]"
                  }`}
                >
                  {item.value}
                </button>
              );
            })}
          </div>
        ) : null}

        <div ref={scrollEndRef} />
      </div>
    </div>
  );
}
