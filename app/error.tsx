"use client";

import { RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-4 py-16 sm:px-6">
      <p className="font-mono text-xs tracking-widest text-[#ef4444] uppercase">
        500 // RUNTIME RECOVERY
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f5f7]">
        Something interrupted this view.
      </h1>
      <p className="mt-3 text-sm text-[#a1a7b3]">
        An unexpected error occurred while rendering this route.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-[#11131a] px-4 py-2 text-sm font-medium text-[#f4f5f7] transition-colors hover:border-white/30"
      >
        <RotateCcw className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
        <span>Retry Render</span>
      </button>
    </div>
  );
}
