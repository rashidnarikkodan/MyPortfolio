"use client";

import type { TerminalEntry } from "@/lib/terminal/types";
import { formatPromptSuffix, HOME_DIR } from "@/lib/terminal/vfs";

export function PromptHeader({ cwd = HOME_DIR }: { cwd?: string }) {
  const suffix = formatPromptSuffix(cwd);
  return (
    <div className="select-none">
      <span className="text-primary">rashid@portfolio</span>
      <span className="text-primary-light">{suffix}</span>
    </div>
  );
}

interface TerminalOutputProps {
  entries: TerminalEntry[];
  promptLabel: string;
}

export function TerminalOutput({ entries, promptLabel }: TerminalOutputProps) {
  const useTwoLinePrompt = promptLabel.startsWith("rashid@portfolio");

  return (
    <div className="space-y-5">
      {entries.map((entry) => (
        <div key={entry.id} className="space-y-1.5">
          {entry.command !== undefined ? (
            useTwoLinePrompt ? (
              <div className="space-y-1">
                <PromptHeader cwd={entry.promptPath ?? HOME_DIR} />
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="shrink-0 select-none text-primary-light">❯</span>
                  <span className="text-[#f5f6fa]">
                    {entry.command}
                    {entry.isInterrupt ? (
                      <span className="text-muted">^C</span>
                    ) : null}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="select-none text-primary">{promptLabel}</span>
                <span className="text-[#f5f6fa]">
                  {entry.command}
                  {entry.isInterrupt ? (
                    <span className="text-muted">^C</span>
                  ) : null}
                </span>
              </div>
            )
          ) : null}

          {entry.lines.length > 0 ? (
            <div className="space-y-1.5 border-l border-white/[0.06] pl-3 sm:pl-4">
              {entry.lines.map((line, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                >
                  {line.interactiveItems && line.interactiveItems.length > 0 ? (
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
                      {line.interactiveItems.map((item) => (
                        <div
                          key={item.label}
                          className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-0.5"
                        >
                          {item.permissions ? (
                            <span className="text-xs text-muted">
                              {item.permissions}
                            </span>
                          ) : null}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              item.onSelect();
                            }}
                            className={`text-left transition-colors hover:underline underline-offset-4 ${
                              item.tone === "accent"
                                ? "text-primary-light"
                                : item.tone === "violet"
                                  ? "text-primary-soft hover:text-primary-light"
                                  : "text-[#e5e7eb] hover:text-primary-light"
                            }`}
                          >
                            {item.label}
                          </button>
                          {item.meta ? (
                            <span className="whitespace-pre-wrap text-xs text-muted">
                              {item.meta}
                            </span>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-baseline gap-3">
                      {line.label ? (
                        <span className="min-w-[6rem] text-muted sm:min-w-[9.5rem]">
                          {line.label}
                        </span>
                      ) : null}
                      <span
                        className={`whitespace-pre-wrap ${
                          line.tone === "accent"
                            ? "text-primary-light"
                            : line.tone === "violet"
                              ? "text-primary-soft"
                              : line.tone === "error"
                                ? "text-danger"
                                : line.tone === "muted"
                                  ? "text-muted"
                                  : "text-[#d1d5db]"
                        }`}
                      >
                        {line.text}
                      </span>
                    </div>
                  )}

                  {line.action ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        line.action?.onTrigger();
                      }}
                      className="text-xs text-primary-soft transition-colors hover:text-primary-light hover:underline"
                    >
                      [{line.action.label}]
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
