import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";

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

export function resolvePortraitSource(): string | null {
  if (siteConfig.portraitUrl.trim().length > 0) {
    return siteConfig.portraitUrl.trim();
  }

  for (const relativePath of PORTRAIT_CANDIDATES) {
    const fullPath = path.join(process.cwd(), "public", relativePath);
    if (fs.existsSync(fullPath)) {
      return `/${relativePath}`;
    }
  }

  return null;
}
