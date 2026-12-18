"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ModelContextApi } from "@/components/agents/webmcp-register";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

declare global {
  interface Navigator {
    modelContext?: ModelContextApi;
  }
}

export function WebMcpProvider() {
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const modelContext = navigator.modelContext;
    if (!modelContext) return;

    let cancelled = false;
    let unregister: (() => void) | undefined;

    void import("@/components/agents/webmcp-register").then(
      ({ registerPortfolioWebMcp }) => {
        if (cancelled) return;
        unregister = registerPortfolioWebMcp(modelContext, {
          getPathname: () => window.location.pathname,
          navigate: (path) => router.push(path),
          scrollTo,
        });
      }
    );

    return () => {
      cancelled = true;
      unregister?.();
    };
  }, [router, scrollTo]);

  return null;
}
