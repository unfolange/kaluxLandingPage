// Waitlist storage. Server-only: imported only from src/app/agroindex-mcp/actions.ts.
//
// Where entries go, first match wins:
//   1. Redis over REST (Upstash, or Vercel KV which is Upstash underneath):
//      KV_REST_API_URL + KV_REST_API_TOKEN, or
//      UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN.
//      One hash per list, field = email, value = JSON entry. HSETNX keeps the
//      first sign-up and makes repeats a no-op.
//      Export: HGETALL waitlist:agro (see ops/cambios/2026-12-agro-mcp-waitlist/build.md).
//   2. A JSONL file: WAITLIST_FILE, or .data/waitlist-<list>.jsonl outside
//      production. Fine for local dev or a single self-hosted server; not for
//      serverless (the filesystem is read-only or ephemeral there).
//   3. Nothing configured in production: throws, so the form shows an error
//      instead of pretending to save.
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

export type WaitlistEntry = {
  email: string;
  profile: string | null;
  createdAt: string;
  source: string;
};

export class WaitlistUnavailableError extends Error {}

function redisConfig() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

function filePath(list: string): string | null {
  if (process.env.WAITLIST_FILE) return process.env.WAITLIST_FILE;
  if (process.env.NODE_ENV !== "production") {
    return path.join(/*turbopackIgnore: true*/ process.cwd(), ".data", `waitlist-${list}.jsonl`);
  }
  return null;
}

/** Saves the entry. Returns false if the email was already on the list. */
export async function addToWaitlist(list: string, entry: WaitlistEntry): Promise<boolean> {
  const redis = redisConfig();
  if (redis) {
    const res = await fetch(redis.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${redis.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["HSETNX", `waitlist:${list}`, entry.email, JSON.stringify(entry)]),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Redis REST ${res.status}`);
    const data = (await res.json()) as { result?: number; error?: string };
    if (data.error) throw new Error(`Redis REST: ${data.error}`);
    return data.result === 1;
  }

  const file = filePath(list);
  if (!file) throw new WaitlistUnavailableError("No waitlist storage configured");

  // turbopackIgnore: the path is only known at runtime; without it the whole
  // project gets traced into the server bundle.
  await mkdir(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
  const existing = await readFile(/*turbopackIgnore: true*/ file, "utf8").catch(() => "");
  const already = existing
    .split("\n")
    .filter(Boolean)
    .some((line) => {
      try {
        return (JSON.parse(line) as WaitlistEntry).email === entry.email;
      } catch {
        return false;
      }
    });
  if (already) return false;
  await appendFile(/*turbopackIgnore: true*/ file, JSON.stringify(entry) + "\n", "utf8");
  return true;
}
