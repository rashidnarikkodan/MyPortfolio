import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";

export function resolvePortraitSource(): string | null {
  if (siteConfig.portraitUrl.trim().length > 0) {
    return siteConfig.portraitUrl.trim();
  }

  const candidates = ["rashid.jpg", "rashid.jpeg", "rashid.png", "rashid.webp"];
  for (const filename of candidates) {
    const fullPath = path.join(process.cwd(), "public", "images", filename);
    if (fs.existsSync(fullPath)) {
      return `/images/${filename}`;
    }
  }

  return null;
}
