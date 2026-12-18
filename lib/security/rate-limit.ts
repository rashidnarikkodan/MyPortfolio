import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { RateLimitError } from "@/lib/errors/api-error";

interface BucketEntry {
  timestamps: number[];
}

declare global {
  var __rateLimitStore: Map<string, BucketEntry> | undefined;
}

const store: Map<string, BucketEntry> = globalThis.__rateLimitStore ?? new Map();
globalThis.__rateLimitStore = store;

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export function hashIdentifier(value: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "rashid-portfolio-ip-salt";
  return crypto.createHash("sha256").update(`${salt}:${value}`).digest("hex").slice(0, 16);
}

interface RateLimitOptions {
  namespace: string;
  limit: number;
  windowMs: number;
}

export function enforceRateLimit(
  request: NextRequest,
  options: RateLimitOptions
): { remaining: number } {
  const now = Date.now();
  const ip = getClientIp(request);
  const key = `${options.namespace}:${hashIdentifier(ip)}`;
  const windowStart = now - options.windowMs;

  const entry = store.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

  if (entry.timestamps.length >= options.limit) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + options.windowMs - now) / 1000)
    );
    store.set(key, entry);
    throw new RateLimitError(retryAfterSeconds);
  }

  entry.timestamps.push(now);
  store.set(key, entry);

  // Opportunistic cleanup to keep memory bounded
  if (store.size > 2000) {
    for (const [entryKey, value] of store.entries()) {
      const fresh = value.timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        store.delete(entryKey);
      } else {
        value.timestamps = fresh;
      }
    }
  }

  return { remaining: Math.max(0, options.limit - entry.timestamps.length) };
}
