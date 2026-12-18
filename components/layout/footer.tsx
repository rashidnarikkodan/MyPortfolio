"use client";

import { Terminal } from "lucide-react";
import { openPortfolioTerminal } from "@/components/terminal/terminal-host";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="no-print relative z-10 w-full px-6 py-10 sm:px-10 lg:px-14 xl:px-20">
      <div className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 text-sm text-[#8b92a1] sm:flex-row sm:items-center">
        <div className="text-[#8b92a1]">
          <span>© 2026 {siteConfig.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            WhatsApp
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.x}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            X
          </a>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            Instagram
          </a>
          <a
            href={siteConfig.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            LeetCode
          </a>
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f6fa]"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={openPortfolioTerminal}
            aria-label="Open portfolio terminal"
            className="inline-flex items-center gap-1.5 text-copy-secondary transition-colors hover:text-primary-soft"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Terminal</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
