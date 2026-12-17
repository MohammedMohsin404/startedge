import { readJsonStore, writeJsonStore } from "@/lib/server/storage";

interface RateLimitEntry {
  key: string;
  timestamps: number[];
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function consumeSlidingWindowLimit(params: {
  storeFile: string;
  key: string;
  maxHits: number;
  windowMs: number;
}): Promise<{ allowed: boolean; retryAfterSeconds?: number }> {
  const now = Date.now();
  const cutoff = now - params.windowMs;
  const entries = await readJsonStore<RateLimitEntry>(params.storeFile);
  const existing = entries.find((entry) => entry.key === params.key);
  const hits = (existing?.timestamps ?? []).filter((ts) => ts > cutoff);

  if (hits.length >= params.maxHits) {
    const oldest = Math.min(...hits);
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + params.windowMs - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  hits.push(now);
  const updated = entries.filter((entry) => entry.key !== params.key);
  updated.push({ key: params.key, timestamps: hits });
  await writeJsonStore(params.storeFile, updated);

  return { allowed: true };
}
