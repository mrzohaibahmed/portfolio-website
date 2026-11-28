/**
 * Minimal in-memory sliding-window rate limiter.
 *
 * Good enough to stop casual spam on a portfolio contact form. On serverless
 * platforms each instance keeps its own memory, so limits are per-instance,
 * not global. For a shared limit, swap this for Upstash Redis (see README).
 */

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export type RateLimitResult =
  | { ok: true; remaining: number }
  | { ok: false; retryAfterSeconds: number };

const MAX_TRACKED_KEYS = 5_000;
const hitsByKey = new Map<string, number[]>();

export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions = { limit: 5, windowMs: 10 * 60 * 1000 },
): RateLimitResult {
  const now = Date.now();
  const recent = (hitsByKey.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hitsByKey.set(key, recent);
    const oldest = recent[0] ?? now;
    return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
  }

  recent.push(now);
  hitsByKey.set(key, recent);
  if (hitsByKey.size > MAX_TRACKED_KEYS) prune(now, windowMs);

  return { ok: true, remaining: limit - recent.length };
}

function prune(now: number, windowMs: number): void {
  for (const [key, hits] of hitsByKey) {
    if (hits.every((t) => now - t >= windowMs)) hitsByKey.delete(key);
  }
  // Still too big (sustained flood): drop the oldest keys.
  while (hitsByKey.size > MAX_TRACKED_KEYS) {
    const firstKey = hitsByKey.keys().next().value;
    if (firstKey === undefined) break;
    hitsByKey.delete(firstKey);
  }
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}
