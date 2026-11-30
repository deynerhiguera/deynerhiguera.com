type Env = Record<string, string | undefined>;

export type SharedStore = { url: string; token: string };

/** Upstash Redis credentials, under either of the names its integrations set. */
export function sharedStore(env: Env): SharedStore | null {
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

/**
 * The assistant costs money per question, so in production it stays off unless
 * the rate limit can be shared between server instances.
 */
export function assistantEnabled(env: Env): boolean {
  if (!env.ANTHROPIC_API_KEY) return false;
  if (sharedStore(env)) return true;
  return env.NODE_ENV !== "production" || env.ASSISTANT_RATE_LIMIT === "memory";
}
