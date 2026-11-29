// Minimal Upstash Redis REST client (no extra dependency). Vercel's Upstash
// integration injects KV_REST_API_URL / KV_REST_API_TOKEN (older setups use
// UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) when the database is
// connected to the project, so nothing has to be pasted by hand.

function config() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").trim().replace(/\/+$/, "")
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "").trim()
  const ok = url.startsWith("https://") || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url)
  return ok && token ? { url, token } : null
}

export function hasRedis(): boolean {
  return config() !== null
}

/** Run one Redis command, e.g. redis(["HSET", "key", "field", "value"]). */
export async function redis<T = unknown>(command: (string | number)[]): Promise<T> {
  const cfg = config()
  if (!cfg) throw new Error("Redis storage is not connected.")
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data?.error) {
    throw new Error(`Redis request failed (${res.status})${data?.error ? `: ${String(data.error).slice(0, 120)}` : ""}`)
  }
  return data.result as T
}
