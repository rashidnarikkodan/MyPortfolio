import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";

export interface PortraitSources {
  src: string;
  avifSrc?: string;
  webpSrc?: string;
  width?: number;
  height?: number;
}

const PORTRAIT_CANDIDATES = [
  "me.png",
  "me.webp",
  "me.jpg",
  "me.jpeg",
  "rashid.png",
  "rashid.webp",
  "rashid.jpg",
  "rashid.jpeg",
  "images/me.png",
  "images/me.webp",
  "images/me.jpg",
  "images/me.jpeg",
  "images/rashid.png",
  "images/rashid.webp",
  "images/rashid.jpg",
  "images/rashid.jpeg",
] as const;

export function resolvePortraitSources(): PortraitSources | null {
  const configured = siteConfig.portraitUrl.trim();
  if (configured.length > 0) {
    if (configured === "/me.png") {
      return {
        src: "/me.png",
        avifSrc: fs.existsSync(path.join(process.cwd(), "public", "me.avif"))
          ? "/me.avif"
          : undefined,
        webpSrc: fs.existsSync(path.join(process.cwd(), "public", "me.webp"))
          ? "/me.webp"
          : undefined,
        width: 1074,
        height: 1080,
      };
    }
    return { src: configured };
  }

  for (const relativePath of PORTRAIT_CANDIDATES) {
    const fullPath = path.join(process.cwd(), "public", relativePath);
    if (fs.existsSync(fullPath)) {
      const base = relativePath.replace(/\.(png|webp|jpg|jpeg)$/i, "");
      const avifCandidate = `${base}.avif`;
      const webpCandidate = `${base}.webp`;
      return {
        src: `/${relativePath}`,
        avifSrc: fs.existsSync(path.join(process.cwd(), "public", avifCandidate))
          ? `/${avifCandidate}`
          : undefined,
        webpSrc:
          relativePath !== webpCandidate &&
          fs.existsSync(path.join(process.cwd(), "public", webpCandidate))
            ? `/${webpCandidate}`
            : undefined,
        ...(relativePath === "me.png" ? { width: 1074, height: 1080 } : {}),
      };
    }
  }

  return null;
}
