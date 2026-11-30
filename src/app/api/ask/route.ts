import { createHash } from "node:crypto";

import Anthropic from "@anthropic-ai/sdk";

import { assistantEnabled, sharedStore } from "@/lib/assistant/config";
import { checkLimit, memoryIncrement, upstashIncrement } from "@/lib/assistant/limit";
import { systemPrompt, userPrompt } from "@/lib/assistant/prompt";
import { isSameOrigin, parseQuestion, type AnswerEvent } from "@/lib/assistant/request";
import { retrieve } from "@/lib/assistant/retrieve";

export const maxDuration = 30;

const model = "claude-opus-5-5";
const localCounters = memoryIncrement();

const reply = (status: number, headers?: HeadersInit) => new Response(null, { status, headers });

/** Visitors are counted by a hash, so addresses are not stored. */
function visitorId(headers: Headers) {
  const address =
    headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return createHash("sha256").update(address).digest("hex").slice(0, 24);
}

export async function POST(request: Request) {
  if (!assistantEnabled(process.env)) return reply(503);
  if (!isSameOrigin(request.headers)) return reply(403);
  if (Number(request.headers.get("content-length")) > 2000) return reply(413);

  const parsed = parseQuestion(await request.json().catch(() => null));
  if (!parsed) return reply(400);

  try {
    const store = sharedStore(process.env);
    const increment = store ? upstashIncrement(store) : localCounters;
    const verdict = await checkLimit(increment, visitorId(request.headers));
    if (!verdict.allowed) return reply(429, { "Retry-After": String(verdict.retryAfter) });
  } catch (error) {
    // Without a working limit, no paid request is made.
    console.error("Rate limit check failed", error);
    return reply(503);
  }

  const { question, locale } = parsed;
  const client = new Anthropic({ maxRetries: 1, timeout: 20_000 });
  const stream = client.beta.messages.stream(
    {
      model,
      max_tokens: 2000,
      output_config: { effort: "low" },
      // If a safety check declines the request, the API retries on another model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt(question, retrieve(question), locale) }],
    },
    { signal: request.signal },
  );

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: AnswerEvent) =>
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));

      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ type: "text", text: event.delta.text });
          }
        }
        const message = await stream.finalMessage();
        send({ type: message.stop_reason === "refusal" ? "refusal" : "done" });
      } catch (error) {
        if (request.signal.aborted) return;
        if (error instanceof Anthropic.APIError) {
          console.error(`Claude API error ${error.status}`, error.message);
        } else {
          console.error("Assistant stream failed", error);
        }
        send({ type: "error" });
      }
      controller.close();
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
