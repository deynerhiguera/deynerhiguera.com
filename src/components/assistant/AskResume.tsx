"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { maxQuestionLength, type AnswerEvent } from "@/lib/assistant/request";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Exchange = { id: number; question: string; answer: string; error: string };

type AskResumeProps = { locale: Locale; labels: Dictionary["assistant"] };

export function AskResume({ locale, labels }: AskResumeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [busy, setBusy] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) input.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [exchanges]);

  function close() {
    setIsOpen(false);
    toggle.current?.focus();
  }

  async function ask(question: string) {
    if (busy || !question) return;
    const id = Date.now();
    const update = (change: (exchange: Exchange) => Partial<Exchange>) =>
      setExchanges((all) =>
        all.map((exchange) =>
          exchange.id === id ? { ...exchange, ...change(exchange) } : exchange,
        ),
      );

    setExchanges((all) => [...all, { id, question, answer: "", error: "" }]);
    setDraft("");
    setBusy(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, locale }),
      });
      if (!response.ok || !response.body) {
        const error = response.status === 429 ? labels.errorLimit : labels.errorGeneric;
        update(() => ({ error }));
        return;
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      let finished = false;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = (buffer + value).split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const event = JSON.parse(line) as AnswerEvent;
          if (event.type === "text") {
            update((exchange) => ({ answer: exchange.answer + event.text }));
            continue;
          }
          finished = true;
          // A declined answer is withdrawn, even if part of it already arrived.
          if (event.type === "refusal") {
            update(() => ({ answer: "", error: labels.errorRefused }));
          }
          if (event.type === "error") update(() => ({ error: labels.errorGeneric }));
        }
      }
      if (!finished) update(() => ({ error: labels.errorGeneric }));
    } catch {
      update(() => ({ error: labels.errorGeneric }));
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(draft.trim());
  }

  return (
    <div className="print:hidden">
      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="ask-title"
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="fixed right-4 bottom-20 z-50 flex max-h-[min(36rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col border-4 border-fg bg-bg"
        >
          <div className="flex items-center justify-between border-b-4 border-fg pl-4">
            <h2 id="ask-title" className="text-xl display">
              {labels.title}
            </h2>
            <button
              type="button"
              onClick={close}
              className="min-h-12 cursor-pointer px-4 text-sm font-bold uppercase hover:text-accent-text"
            >
              {labels.close}
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            <p className="text-sm text-muted">{labels.intro}</p>
            {exchanges.length === 0 && (
              <ul className="space-y-2">
                {labels.suggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => void ask(suggestion)}
                      className="min-h-11 w-full cursor-pointer border-2 border-fg px-3 py-2 text-left text-sm font-semibold hover:bg-fg hover:text-bg"
                    >
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div aria-live="polite" aria-busy={busy} className="space-y-4">
              {exchanges.map((exchange) => (
                <div key={exchange.id} className="space-y-2">
                  <p className="ml-8 bg-accent px-3 py-2 text-sm text-on-accent">
                    {exchange.question}
                  </p>
                  {exchange.answer && (
                    <div className="mr-8 border-2 border-fg px-3 py-2">
                      <p className="text-xs font-bold text-accent-text uppercase">
                        {labels.answerLabel}
                      </p>
                      <p className="mt-1 text-sm whitespace-pre-wrap">{exchange.answer}</p>
                    </div>
                  )}
                  {exchange.error && <p className="text-sm font-semibold">{exchange.error}</p>}
                </div>
              ))}
              {busy && !exchanges.at(-1)?.answer && (
                <p className="text-sm text-muted">{labels.thinking}</p>
              )}
            </div>
            <div ref={end} />
          </div>

          <form onSubmit={onSubmit} className="flex border-t-4 border-fg">
            <input
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={maxQuestionLength}
              aria-label={labels.label}
              placeholder={labels.label}
              className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-base outline-offset-[-3px]"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="min-h-12 cursor-pointer bg-fg px-4 text-sm font-bold text-bg uppercase disabled:cursor-not-allowed disabled:opacity-60"
            >
              {labels.send}
            </button>
          </form>
        </div>
      )}

      <button
        ref={toggle}
        type="button"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        className="fixed right-4 bottom-4 z-50 min-h-12 cursor-pointer border-2 border-bg bg-accent px-5 text-sm font-bold text-on-accent uppercase ring-2 ring-accent"
      >
        {labels.open}
      </button>
    </div>
  );
}
