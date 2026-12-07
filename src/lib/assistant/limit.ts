import type { SharedStore } from "./config.ts";

/** Adds one to a counter that expires, and returns the new value. */
export type Increment = (key: string, ttlSeconds: number) => Promise<number>;

type Rule = { name: string; max: number; windowSeconds: number; perVisitor: boolean };

export const rules: Rule[] = [
  { name: "minute", max: 5, windowSeconds: 60, perVisitor: true },
  { name: "day", max: 30, windowSeconds: 86_400, perVisitor: true },
  // A ceiling for everyone together, which bounds the daily bill.
  { name: "site-day", max: 200, windowSeconds: 86_400, perVisitor: false },
];

export type Verdict = { allowed: true } | { allowed: false; retryAfter: number };

/** Fixed window limits. Rules are checked in order and stop at the first hit. */
export async function checkLimit(
  increment: Increment,
  visitor: string,
  now = Date.now(),
): Promise<Verdict> {
  const seconds = Math.floor(now / 1000);

  for (const rule of rules) {
    const window = Math.floor(seconds / rule.windowSeconds);
    const subject = rule.perVisitor ? visitor : "all";
    const count = await increment(`ask:${rule.name}:${subject}:${window}`, rule.windowSeconds);
    if (count > rule.max) {
      return { allowed: false, retryAfter: (window + 1) * rule.windowSeconds - seconds };
    }
  }

  return { allowed: true };
}

/** Per instance only: for local development. */
export function memoryIncrement(): Increment {
  const counters = new Map<string, { count: number; expires: number }>();

  return async (key, ttlSeconds) => {
    const now = Date.now();
    for (const [name, counter] of counters) {
      if (counter.expires <= now) counters.delete(name);
    }
    const counter = counters.get(key) ?? { count: 0, expires: now + ttlSeconds * 1000 };
    counter.count += 1;
    counters.set(key, counter);
    return counter.count;
  };
}

/** Shared counters through the Upstash Redis REST API. */
export function upstashIncrement({ url, token }: SharedStore): Increment {
  return async (key, ttlSeconds) => {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, ttlSeconds, "NX"],
      ]),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error(`Rate limit store answered ${response.status}`);

    const [first] = (await response.json()) as { result?: number }[];
    if (typeof first?.result !== "number") throw new Error("Unexpected rate limit store reply");
    return first.result;
  };
}
