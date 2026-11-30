import { isLocale, type Locale } from "../../i18n/config.ts";

export const maxQuestionLength = 300;

export type Question = { question: string; locale: Locale };

export function parseQuestion(body: unknown): Question | null {
  if (typeof body !== "object" || body === null) return null;
  const { question, locale } = body as Record<string, unknown>;
  if (typeof question !== "string" || typeof locale !== "string" || !isLocale(locale)) return null;

  const trimmed = question.trim();
  if (!trimmed || trimmed.length > maxQuestionLength) return null;
  return { question: trimmed, locale };
}

/** Browsers send Origin on every POST; other sites must not spend the budget. */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  const host = headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** One line of the streamed reply. */
export type AnswerEvent =
  | { type: "text"; text: string }
  | { type: "refusal" }
  | { type: "error" }
  | { type: "done" };
