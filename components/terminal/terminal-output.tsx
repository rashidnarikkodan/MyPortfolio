"use client";

import type { TerminalEntry } from "@/lib/terminal/types";

interface TerminalOutputProps {
  entries: TerminalEntry[];
  promptLabel: string;
}

export function TerminalOutput({ entries, promptLabel }: TerminalOutputProps) {
  return (
    <div className="space-y-5">
      {entries.map((entry) => (
        <div key={entry.id} className="space-y-1.5">
          {entry.command !== undefined ? (
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="select-none">
                {promptLabel === "rashid@portfolio:~$" ? (
                  <>
                    <span className="text-primary">rashid@portfolio</span>
                    <span className="text-muted">:</span>
                    <span className="text-primary-light">~</span>
                    <span className="text-muted">$</span>
                  </>
                ) : (
                  <span className="text-primary">{promptLabel}</span>
                )}
              </span>
              <span className="text-[#f5f6fa]">
                {entry.command}
                {entry.isInterrupt ? (
                  <span className="text-[#6e7482]">^C</span>
                ) : null}
              </span>
            </div>
          ) : null}

          {entry.lines.length > 0 ? (
            <div className="space-y-1.5 border-l border-white/[0.06] pl-3 sm:pl-4">
              {entry.lines.map((line, index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                >
                  <div className="flex flex-wrap items-baseline gap-3">
                    {line.label ? (
                      <span className="min-w-[9.5rem] text-[#6e7482]">
                        {line.label}
                      </span>
                    ) : null}
                    <span
                      className={
                        line.tone === "accent"
                          ? "text-primary-light"
                          : line.tone === "violet"
                            ? "text-primary-soft"
                            : line.tone === "error"
                              ? "text-danger"
                              : line.tone === "muted"
                                ? "text-muted"
                                : "text-[#d1d5db]"
                      }
                    >
                      {line.text}
                    </span>
                  </div>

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
