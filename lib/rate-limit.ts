// Best-effort in-memory rate limit for the contact form. Resets on cold
// start/redeploy and isn't shared across server instances — acceptable for
// current traffic, but should move to Upstash/Redis (or a platform-level
// limiter) before this gets meaningful volume. No database yet, per spec.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 3;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return false;
}
