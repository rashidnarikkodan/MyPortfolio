"use client";

import { ArrowUpRight, Monitor, RotateCw, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ProjectPreviewKind } from "@/data/projects";

export interface SystemPreviewProject {
  slug: string;
  name: string;
  category: string;
  status: string;
  technologies: string[];
  links: {
    live?: string;
  };
  previewKind?: ProjectPreviewKind;
  iframeDefault?: boolean;
  previewModules?: {
    kind: ProjectPreviewKind;
  }[];
  architectureLayers: {
    layer: string;
    responsibility: string;
  }[];
}

interface SystemPreviewProps {
  project: SystemPreviewProject;
}

export function SystemPreview({ project }: SystemPreviewProps) {
  const liveUrl = project.links.live;
  const previewKind: ProjectPreviewKind =
    project.previewKind ?? project.previewModules?.[0]?.kind ?? "auto";

  const [mode, setMode] = useState<"live" | "system">(
    liveUrl ? (project.iframeDefault !== false ? "live" : "system") : "system"
  );
  const [allowLivePreview, setAllowLivePreview] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [frameKey, setFrameKey] = useState(0);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive simulation states for custom views
  const [washStage, setWashStage] = useState<"QUEUED" | "IN_BAY" | "COMPLETED">(
    "IN_BAY"
  );
  const [locale, setLocale] = useState<"en" | "ar">("en");
  const [rbacRole, setRbacRole] = useState<"customer" | "admin">("customer");

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px), (min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const sync = () => {
      setAllowLivePreview(media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "40px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [allowLivePreview, mode]);

  if (allowLivePreview && mode === "live" && liveUrl) {
    return (
      <div
        ref={containerRef}
        className="relative flex aspect-video min-h-[340px] w-full flex-col overflow-hidden border border-primary/50 bg-[#07080d]/95 sm:min-h-[420px]"
      >
        {/* Minimal Iframe Control Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/25 px-4 py-3 text-sm sm:px-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-pressed={true}
              onClick={() => setMode("live")}
              className="border-b border-primary py-1 text-foreground sm:py-0 sm:pb-0.5"
            >
              Live Preview
            </button>
            <button
              type="button"
              aria-pressed={false}
              onClick={() => setMode("system")}
              className="py-1 text-[#8b92a1] transition-colors hover:text-[#f5f6fa] sm:py-0 sm:pb-0.5"
            >
              System View
            </button>
          </div>

          <div className="flex items-center gap-3 text-[#8b92a1]">
            <button
              type="button"
              aria-pressed={viewport === "desktop"}
              onClick={() => setViewport("desktop")}
              aria-label="Desktop preview width"
              className={`hidden transition-colors sm:inline-flex ${
                viewport === "desktop" ? "text-primary" : "hover:text-foreground"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-pressed={viewport === "mobile"}
              onClick={() => setViewport("mobile")}
              aria-label="Mobile preview width"
              className={`hidden transition-colors sm:inline-flex ${
                viewport === "mobile" ? "text-primary" : "hover:text-foreground"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFrameLoaded(false);
                setFrameKey((prev) => prev + 1);
              }}
              aria-label="Reload live preview"
              className="-m-1.5 inline-flex p-2 transition-colors hover:text-[#f5f6fa] sm:m-0 sm:p-0"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 text-[#d1d5db] transition-colors hover:text-[#f5f6fa] sm:py-0"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Responsive Lazy-Mounted Iframe Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#040406]">
          {!frameLoaded ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-[#8b92a1]">
              <span>Loading {liveUrl.replace(/^https?:\/\//, "")}...</span>
              <span className="text-[11px] text-muted">
                If blocked by frame headers, use Open above.
              </span>
            </div>
          ) : null}

          {inView ? (
            <iframe
              key={frameKey}
              src={liveUrl}
              title={`${project.name} live preview`}
              loading="lazy"
              onLoad={() => setFrameLoaded(true)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer-when-downgrade"
              className={`h-full bg-white transition-all duration-300 ${
                viewport === "mobile"
                  ? "w-[375px] max-w-full border-x border-primary/45"
                  : "w-full border-0"
              } ${frameLoaded ? "opacity-100" : "opacity-0"}`}
            />
          ) : null}
        </div>
      </div>
    );
  }

  const headerToggle =
    allowLivePreview && liveUrl ? (
    <div className="flex items-center gap-5 text-sm">
      <button
        type="button"
        aria-pressed={false}
        onClick={() => setMode("live")}
        className="pb-0.5 text-[#9ca3af] transition-colors hover:text-[#f5f6fa]"
      >
        Live Preview
      </button>
      <button
        type="button"
        aria-pressed={true}
        onClick={() => setMode("system")}
        className="border-b border-primary pb-0.5 text-foreground"
      >
        System View
      </button>
    </div>
  ) : null;

  if (previewKind === "queue-board") {
    const stages: Array<{
      key: "QUEUED" | "IN_BAY" | "COMPLETED";
      label: string;
      redisState: string;
      socketEvent: string;
      bayStatus: string;
    }> = [
      {
        key: "QUEUED",
        label: "Queued",
        redisState: "ZADD bay:01 1766041200 bkg_842 · Lock Held (300s TTL)",
        socketEvent: 'io.to("bay:01").emit("queue:updated", { position: 2 })',
        bayStatus: "Waiting for Bay 01 slot window",
      },
      {
        key: "IN_BAY",
        label: "In Bay",
        redisState: "Active service state · MongoDB booking CONFIRMED",
        socketEvent: 'io.to("user:419").emit("booking:status", "IN_BAY")',
        bayStatus: "Vehicle currently inside Bay 01",
      },
      {
        key: "COMPLETED",
        label: "Completed",
        redisState: "ZREM bay:01 bkg_842 · Slot lock released",
        socketEvent: 'io.to("bay:01").emit("queue:updated", { nextReady: true })',
        bayStatus: "Payment HMAC verified · Ready for handoff",
      },
    ];

    const current = stages.find((s) => s.key === washStage) ?? stages[1];

    return (
      <div
        ref={containerRef}
        className="relative flex w-full flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#07080d]/85 p-5 sm:min-h-[420px] sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 80% 20%, rgba(139,92,246,0.16), transparent), radial-gradient(ellipse 50% 50% at 15% 85%, rgba(168,85,247,0.12), transparent)",
          }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#9ca3af]">Interactive Queue Simulation</p>
            <p className="font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl">
              WashQueue Bay &amp; Lock State
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm sm:text-base">
            {headerToggle}
            <div className="flex items-center gap-5">
              {stages.map((stage) => (
                <button
                  key={stage.key}
                  type="button"
                  aria-pressed={washStage === stage.key}
                  onClick={() => setWashStage(stage.key)}
                  className={`border-b pb-1 transition-colors ${
                    washStage === stage.key
                      ? "border-primary text-foreground"
                      : "border-transparent text-[#8b92a1] hover:text-[#d1d5db]"
                  }`}
                >
                  {stage.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 my-5 grid gap-5 sm:my-8 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-sm text-[#9ca3af]">Bay State</p>
            <p className="mt-2 text-base leading-relaxed font-medium text-[#f5f6fa] sm:text-lg">
              {current.bayStatus}
            </p>
          </div>
          <div>
            <p className="text-sm text-[#9ca3af]">Redis &amp; Persistence</p>
            <p className="mt-2 font-mono text-sm leading-relaxed break-words text-primary-light sm:text-[15px]">
              {current.redisState}
            </p>
          </div>
          <div>
            <p className="text-sm text-[#9ca3af]">Socket.IO Broadcast</p>
            <p className="mt-2 font-mono text-sm leading-relaxed break-words text-[#c4b5fd] sm:text-[15px]">
              {current.socketEvent}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-sm text-[#a1a7b3] sm:text-[15px]">
          <span>Razorpay HMAC-SHA256 Verified</span>
          <span>LangChain RAG Context Active</span>
        </div>
      </div>
    );
  }

  if (previewKind === "ecommerce-crm") {
    return (
      <div
        ref={containerRef}
        className="relative flex w-full flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#07080d]/85 p-5 sm:min-h-[420px] sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 25% 25%, rgba(124,58,237,0.16), transparent), radial-gradient(ellipse 55% 50% at 85% 80%, rgba(168,85,247,0.12), transparent)",
          }}
        />

        <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="text-sm text-[#9ca3af]">Server-Rendered MVC Pipeline</p>
            <p className="font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl">
              Venicara Storefront &amp; Admin CRM
            </p>
          </div>
          {headerToggle ?? (
            <span className="text-sm text-[#a1a7b3]">Node · Express · MongoDB · EJS</span>
          )}
        </div>

        <div className="relative z-10 my-5 grid gap-5 sm:my-8 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="font-serif text-xl italic text-primary sm:text-2xl">
              01 Storefront
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-[#d1d5db]">
              EJS-rendered catalog, fragrance variants, persistent cart, and wishlist
              state.
            </p>
          </div>
          <div>
            <p className="font-serif text-xl italic text-[#f5f6fa] sm:text-2xl">
              02 Checkout
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-[#d1d5db]">
              Server-side line-item price recalculation, stock checks, and immutable
              order snapshots.
            </p>
          </div>
          <div>
            <p className="font-serif text-xl italic text-[#a78bfa] sm:text-2xl">
              03 Admin CRM
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-[#d1d5db]">
              MongoDB aggregation pipelines powering sales analytics, customer
              records, and order fulfillment.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-sm text-[#9ca3af] sm:text-[15px]">
          <span>Unified Express MVC Architecture</span>
          <span>Payment &amp; Inventory Integrity</span>
        </div>
      </div>
    );
  }

  if (previewKind === "bakery-rbac") {
    return (
      <div
        ref={containerRef}
        className="relative flex w-full flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#07080d]/85 p-5 sm:min-h-[420px] sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 75% 25%, rgba(139,92,246,0.14), transparent), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(16,185,129,0.08), transparent)",
          }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#9ca3af]">Bilingual Localization &amp; RBAC</p>
            <p className="font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl">
              Burj Al Khaleej Directionality
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm sm:text-base">
            {headerToggle}
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
                className={`border-b pb-1 transition-colors ${
                  locale === "en"
                    ? "border-primary text-foreground"
                    : "border-transparent text-[#8b92a1] hover:text-[#d1d5db]"
                }`}
              >
                English (LTR)
              </button>
              <button
                type="button"
                aria-pressed={locale === "ar"}
                onClick={() => setLocale("ar")}
                className={`border-b pb-1 transition-colors ${
                  locale === "ar"
                    ? "border-[#7c3aed] text-[#f5f6fa]"
                    : "border-transparent text-[#8b92a1] hover:text-[#d1d5db]"
                }`}
              >
                العربية (RTL)
              </button>
            </div>
          </div>
        </div>

        <div
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="relative z-10 my-5 border-l-2 border-primary/60 py-2 pl-5 rtl:border-r-2 rtl:border-l-0 rtl:pr-5 rtl:pl-0 sm:my-8"
        >
          <p className="font-display text-2xl font-semibold text-[#f5f6fa] sm:text-3xl">
            {locale === "ar"
              ? "برج الخليج — إدارة المخبز والمتجر الإلكتروني"
              : "Burj Al Khaleej — Bakery Management & Storefront"}
          </p>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#d1d5db] sm:text-[17px]">
            {locale === "ar"
              ? "تطبيق React متكامل مع Firebase و Firestore مع صلاحيات المستخدمين وتحسين الصور عبر Cloudinary."
              : "React application powered by Firebase Auth, Cloud Firestore, Cloudinary media pipelines, and directional RTL/LTR support."}
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-sm sm:text-[15px]">
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-pressed={rbacRole === "customer"}
              onClick={() => setRbacRole("customer")}
              className={
                rbacRole === "customer" ? "text-[#f5f6fa]" : "text-[#8b92a1]"
              }
            >
              Customer Scope
            </button>
            <button
              type="button"
              aria-pressed={rbacRole === "admin"}
              onClick={() => setRbacRole("admin")}
              className={
                rbacRole === "admin" ? "text-primary" : "text-[#8b92a1]"
              }
            >
              Admin RBAC Scope
            </button>
          </div>
          <span className="text-[#d1d5db]">
            {rbacRole === "admin"
              ? "Catalog CRUD · Order Queue · Role Enforcement"
              : "Menu Browsing · Order Placement · Live Status"}
          </span>
        </div>
      </div>
    );
  }

  // Generic data-driven Architecture Blueprint for any newly added Main Project
  return (
    <div
      ref={containerRef}
      className="relative flex w-full flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#07080d]/85 p-5 sm:min-h-[420px] sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 75% 25%, rgba(139,92,246,0.14), transparent), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(168,85,247,0.1), transparent)",
        }}
      />

      <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="text-sm text-[#9ca3af]">{project.category}</p>
          <p className="font-serif text-2xl italic text-[#f5f6fa] sm:text-3xl">
            {project.name} System Architecture
          </p>
        </div>
        {headerToggle}
      </div>

      <div className="relative z-10 my-5 grid gap-5 sm:my-8 sm:grid-cols-2 sm:gap-8">
        {project.architectureLayers.slice(0, 4).map((layer, idx) => (
          <div key={layer.layer}>
            <p className="font-serif text-xl italic text-primary-soft sm:text-2xl">
              {String(idx + 1).padStart(2, "0")} {layer.layer}
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#d1d5db] sm:text-[17px]">
              {layer.responsibility}
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-sm text-[#9ca3af] sm:text-[15px]">
        <span>{project.technologies.slice(0, 4).join(" · ")}</span>
        <span>{project.status}</span>
      </div>
    </div>
  );
}
