"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  const channels = [
    {
      label: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
      external: false,
    },
    {
      label: "WhatsApp",
      value: siteConfig.phone,
      href: siteConfig.whatsapp,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/rashidnarikkodan",
      href: siteConfig.github,
      external: true,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/rashidnarikkodan",
      href: siteConfig.linkedin,
      external: true,
    },
    {
      label: "X",
      value: "@rashidnarikodan",
      href: siteConfig.x,
      external: true,
    },
    {
      label: "Instagram",
      value: "@rashid_narikkodan",
      href: siteConfig.instagram,
      external: true,
    },
    {
      label: "LeetCode",
      value: "leetcode.com/u/rashidnarikkodan",
      href: siteConfig.leetcode,
      external: true,
    },
    {
      label: "Resume",
      value: "View / Download PDF",
      href: siteConfig.resumePath,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-x-clip px-6 pt-20 pb-16 sm:px-10 sm:pt-32 sm:pb-24 lg:px-14 lg:pr-24 xl:px-20 xl:pr-28"
    >
      <div className="grid items-end gap-12 sm:gap-16 lg:grid-cols-12">
        {/* Left: Oversized Closing Statement & Primary Email */}
        <div className="min-w-0 lg:col-span-6">
          <p className="mb-4 text-xs tracking-[0.22em] text-primary uppercase">
            07 — Closing &amp; Contact
          </p>

          <h2
            id="contact-heading"
            data-cursor="editorial"
            className="font-display text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-[#f5f6fa] sm:text-6xl lg:text-[4.25rem]"
          >
            Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-[#c4c9d4]">
              enduring
            </span>
            .
          </h2>

          <p className="mt-6 max-w-md text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
            Open to full-stack software engineering roles, backend architecture
            challenges, and building resilient web systems.
          </p>

          <div className="mt-10 space-y-3">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Magnetic strength={0.14}>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="editorial-link font-serif text-xl italic text-[#f5f6fa] break-all sm:break-normal sm:text-2xl lg:text-3xl"
                >
                  <span>{siteConfig.email}</span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copiedEmail
                    ? "Email copied"
                    : `Copy ${siteConfig.email} to clipboard`
                }
                title={copiedEmail ? "Copied" : "Copy email"}
                className="-m-1.5 inline-flex items-center p-2 text-[#8b92a1] transition-colors hover:text-[#f5f6fa]"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-primary" aria-hidden="true" />
                )}
              </button>
            </div>

            <p className="text-sm text-[#8b92a1] sm:text-base">
              {siteConfig.location}
            </p>
          </div>
        </div>

        {/* Right: Direct Editorial Channels */}
        <div className="min-w-0 lg:col-span-5 lg:col-start-8">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noreferrer" : undefined}
                data-cursor="link"
                className="group flex items-center justify-between gap-3 py-4 transition-colors hover:border-white/[0.16] sm:gap-6"
              >
                <span className="shrink-0 text-xs tracking-[0.18em] text-[#8b92a1] uppercase transition-colors group-hover:text-primary">
                  {channel.label}
                </span>
                <span className="inline-flex min-w-0 items-center gap-2 text-right text-sm text-[#e2e8f0] transition-colors group-hover:text-white sm:text-base">
                  <span className="truncate">{channel.value}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
