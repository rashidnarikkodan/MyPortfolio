"use client";

import type { TerminalEntry } from "@/lib/terminal/types";

interface TerminalOutputProps {
  entries: TerminalEntry[];
  promptLabel: string;
}

export function TerminalOutput({ entries, promptLabel }: TerminalOutputProps) {
  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div key={entry.id} className="space-y-1.5">
          {entry.command !== undefined ? (
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-[#3b82f6]">{promptLabel}</span>
              <span className="text-[#f5f6fa]">
                {entry.command}
                {entry.isInterrupt ? (
                  <span className="text-[#6e7482]">^C</span>
                ) : null}
              </span>
            </div>
          ) : null}

          {entry.lines.length > 0 ? (
            <div className="space-y-1 pl-0 sm:pl-1">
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
                          ? "text-[#93c5fd]"
                          : line.tone === "violet"
                            ? "text-[#c4b5fd]"
                            : line.tone === "error"
                              ? "text-[#f87171]"
                              : line.tone === "muted"
                                ? "text-[#6e7482]"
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
                      className="text-xs text-[#3b82f6] transition-colors hover:text-[#93c5fd] hover:underline"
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
