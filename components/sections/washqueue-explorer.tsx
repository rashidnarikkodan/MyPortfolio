"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { washqueueArchitectureLayers } from "@/data/projects";

export function WashQueueExplorer() {
  const [activeId, setActiveId] = useState(washqueueArchitectureLayers[0].id);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const activeLayer =
    washqueueArchitectureLayers.find((layer) => layer.id === activeId) ??
    washqueueArchitectureLayers[0];

  useEffect(() => {
    const onSelectLayer = (event: Event) => {
      const custom = event as CustomEvent<{ layerId?: string }>;
      const layerId = custom.detail?.layerId;
      if (
        layerId &&
        washqueueArchitectureLayers.some((layer) => layer.id === layerId)
      ) {
        setActiveId(layerId);
        setCopiedSnippet(false);
      }
    };

    window.addEventListener("select-washqueue-layer", onSelectLayer);
    return () => {
      window.removeEventListener("select-washqueue-layer", onSelectLayer);
    };
  }, []);

  function handleSelectLayer(id: string) {
    setActiveId(id);
    setCopiedSnippet(false);
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(activeLayer.dataModelSnippet.code);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      setCopiedSnippet(false);
    }
  }

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative w-full overflow-x-clip px-6 py-20 sm:px-10 sm:py-32 lg:px-14 xl:px-20"
    >
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 text-xs tracking-[0.22em] text-primary uppercase">
          04 — System Architecture · WashQueue
        </p>
        <h2
          id="architecture-heading"
          className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f6fa] sm:text-5xl"
        >
          How WashQueue coordinates{" "}
          <span className="font-serif font-normal italic text-[#c4c9d4]">
            concurrency, queues &amp; retrieval
          </span>
          .
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#a1a7b3] sm:text-[17px]">
          Select a subsystem below to inspect the real request path, concurrency
          guarantees, MongoDB &amp; Redis schemas, and architectural trade-offs.
        </p>
      </div>

      {/* Borderless Editorial Subsystem Tabs */}
      <div
        role="tablist"
        aria-label="WashQueue architecture subsystems"
        className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-white/[0.08] pb-3 sm:gap-x-8 sm:gap-y-4 sm:pb-4"
      >
        {washqueueArchitectureLayers.map((layer) => {
          const active = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              id={`arch-tab-${layer.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="arch-tabpanel"
              onClick={() => handleSelectLayer(layer.id)}
              className={`relative py-2 text-left transition-colors lg:pt-0 lg:pb-2 ${
                active ? "text-foreground" : "text-muted hover:text-copy-secondary"
              }`}
            >
              <span className="mr-2 font-serif text-lg italic text-primary">
                {layer.index}
              </span>
              <span className="text-sm font-medium sm:text-base">
                {layer.title}
              </span>
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[2px] bg-primary lg:-bottom-[17px]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Active Architecture Blueprint */}
      <div
        key={activeLayer.id}
        id="arch-tabpanel"
        role="tabpanel"
        aria-labelledby={`arch-tab-${activeLayer.id}`}
        className="animate-panel-reveal grid gap-12 lg:grid-cols-12"
      >
        {/* Left: Annotated Data Flow Sequence */}
        <div className="min-w-0 lg:col-span-6">
          <p className="font-serif text-2xl italic text-[#f5f6fa]">
            {activeLayer.subtitle}
          </p>
          <p className="mt-3 text-base leading-[1.7] text-[#a1a7b3]">
            {activeLayer.summary}
          </p>

          <div className="mt-8 space-y-7 border-l border-white/[0.12] pl-6">
            {activeLayer.flowSteps.map((step) => (
              <div key={step.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[29px] h-2 w-2 rounded-full bg-primary"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold tracking-wide text-[#f5f6fa]">
                    {step.step} · {step.actor}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#34d399] sm:text-sm">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{step.guarantee}</span>
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#a1a7b3] sm:text-base">
                  {step.action}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-2 border-[#7c3aed]/70 pl-5">
            <p className="text-xs font-medium tracking-widest text-[#c4b5fd] uppercase sm:text-sm">
              Engineering Trade-Off
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#d1d5db] sm:text-base">
              {activeLayer.tradeOff}
            </p>
          </div>
        </div>

        {/* Right: Concrete Schema / Lock / API Code */}
        <div className="min-w-0 lg:col-span-6">
          <div className="bg-[#07080d]/90 p-5 sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
              <span className="min-w-0 break-words text-sm font-medium text-[#d1d5db]">
                {activeLayer.dataModelSnippet.title}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label={copiedSnippet ? "Code copied" : "Copy code snippet"}
                title={copiedSnippet ? "Copied" : "Copy code"}
                className="-m-1.5 inline-flex shrink-0 items-center p-2 text-[#a1a7b3] transition-colors hover:text-[#f5f6fa]"
              >
                {copiedSnippet ? (
                  <Check
                    className="h-4 w-4 text-[#10b981]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>

            <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-[#d1d5db] sm:text-sm">
              <code>{activeLayer.dataModelSnippet.code}</code>
            </pre>
          </div>

          <p className="mt-4 text-sm text-[#8b92a1]">
            Components involved: {activeLayer.components.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
