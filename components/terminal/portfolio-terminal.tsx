"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { TerminalOutput } from "@/components/terminal/terminal-output";
import { getAutocompleteCandidates } from "@/lib/terminal/autocomplete";
import { parseCommandInput } from "@/lib/terminal/parser";
import { findCommand } from "@/lib/terminal/registry";
import type { TerminalEntry, TerminalRuntimeContext } from "@/lib/terminal/types";

const PROMPT_LABEL = "rashid@portfolio:~$";

const WELCOME_ENTRY: TerminalEntry = {
  id: "welcome",
  lines: [
    { text: "Interactive portfolio terminal.", tone: "accent" },
    {
      text: "Explore projects, engineering experience, technologies and contact information.",
      tone: "default",
    },
    { text: "Type 'help' to see available commands.", tone: "muted" },
  ],
};

export function PortfolioTerminal({ initialOpen = false }: { initialOpen?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const [open, setOpen] = useState(initialOpen);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME_ENTRY]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [suggestionIdx, setSuggestionIdx] = useState<number>(0);

  const draftInputRef = useRef<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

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

  const runtimeCtx = useMemo<TerminalRuntimeContext>(
    () => ({
      navigateSection,
      navigateRoute,
      openExternal,
      copyToClipboard,
      clearScreen,
      closeTerminal,
      getCommandHistory: () => commandHistory,
      currentPathname: pathname,
    }),
    [
      clearScreen,
      closeTerminal,
      commandHistory,
      copyToClipboard,
      navigateRoute,
      navigateSection,
      openExternal,
      pathname,
    ]
  );

  const suggestions = useMemo(() => {
    if (historyCursor !== -1) return [];
    return getAutocompleteCandidates(input);
  }, [historyCursor, input]);

  const runCommand = useCallback(
    async (rawText: string) => {
      const parsed = parseCommandInput(rawText);
      const trimmed = rawText.trim();

      setHistoryCursor(-1);
      draftInputRef.current = "";
      setSuggestionIdx(0);
      setInput("");

      if (!trimmed) {
        setEntries((prev) => [
          ...prev,
          { id: `${Date.now()}-${Math.random()}`, command: "", lines: [] },
        ]);
        return;
      }

      setCommandHistory((prev) => [...prev, trimmed]);

      const def = findCommand(parsed.command);
      if (!def) {
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            command: trimmed,
            lines: [
              {
                text: `Command not found: '${parsed.command}'. Type 'help' to see available commands.`,
                tone: "error",
              },
            ],
          },
        ]);
        return;
      }

      const result = await def.execute(parsed.args, runtimeCtx);
      if (parsed.command === "clear") {
        return;
      }

      if (result && result.length > 0) {
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            command: trimmed,
            lines: result,
          },
        ]);
      } else {
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            command: trimmed,
            lines: [],
          },
        ]);
      }
    },
    [runtimeCtx]
  );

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

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeTerminal}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background/65 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reducedMotion ? false : { y: 14, scale: 0.985, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reducedMotion ? undefined : { y: 10, scale: 0.985, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.focus();
            }}
            className="relative flex h-[85vh] w-full flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#07080d]/92 font-mono text-sm leading-relaxed text-[#e5e7eb] shadow-[0_32px_110px_rgba(0,0,0,0.92),0_0_0_1px_rgba(139,92,246,0.14)] backdrop-blur-2xl sm:h-[78vh] sm:max-w-4xl"
          >
            {/* Minimal Session Hairline Header (No close X button, no decorative dots) */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3 text-xs text-muted sm:px-8">
              <span className="tracking-wide text-[#94a3b8]">
                rashid@portfolio <span className="text-primary">/</span> interactive shell
              </span>
              <span className="hidden text-[11px] text-muted sm:inline">
                type <span className="text-[#cbd5e1]">help</span> or press{" "}
                <span className="text-[#cbd5e1]">Esc</span>
              </span>
            </div>

            {/* Output History + Active Prompt */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-[14px] sm:px-8 sm:py-7 sm:text-[15px]">
              <TerminalOutput entries={entries} promptLabel={PROMPT_LABEL} />

              <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                <span className="shrink-0 select-none">
                  <span className="text-primary">rashid@portfolio</span>
                  <span className="text-muted">:</span>
                  <span className="text-primary-light">~</span>
                  <span className="text-muted">$</span>
                </span>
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
                  aria-label="Terminal command input"
                  className="terminal-input min-w-[12ch] flex-1 border-none bg-transparent text-[14px] text-foreground caret-primary outline-none sm:text-[15px]"
                />
              </div>

              {/* Contextual Autocomplete (Shown only while typing) */}
              {suggestions.length > 0 ? (
                <div className="space-y-0.5 border-t border-white/[0.06] pt-3 text-xs sm:text-[13px]">
                  {suggestions.map((item, idx) => {
                    const active = idx === suggestionIdx;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onMouseEnter={() => setSuggestionIdx(idx)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setInput(item.value);
                          inputRef.current?.focus();
                        }}
                        className={`flex w-full items-baseline justify-between gap-4 border-l-2 px-3 py-1.5 text-left transition-colors ${
                          active
                            ? "border-primary bg-primary/[0.1] text-primary-light"
                            : "border-transparent text-[#8b92a1] hover:text-[#e5e7eb]"
                        }`}
                      >
                        <span>{item.value}</span>
                        <span className="truncate text-[11px] text-[#6e7482]">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div ref={scrollEndRef} />
            </div>

            {/* Quiet Keyboard Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-5 py-3 text-[11px] text-[#6e7482] sm:px-8">
              <span>Tab complete · ↑↓ history · Ctrl+L clear · Ctrl+C cancel</span>
              <span>Ctrl+Enter, Esc, or exit to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
