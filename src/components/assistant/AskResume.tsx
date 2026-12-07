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
          className="fixed start-5 bottom-28 z-50 flex max-h-[min(36rem,calc(100dvh-9rem))] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-accent/50 bg-surface shadow-[0_0_60px_-15px_var(--accent)]"
        >
          <div className="flex items-center justify-between border-b border-line pl-4">
            <h2 id="ask-title" className="text-xl font-bold">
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
                      className="min-h-11 w-full cursor-pointer rounded-xl border border-line px-3 py-2 text-left text-sm font-semibold hover:border-accent hover:bg-accent/20"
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
                  <p className="ml-8 rounded-xl rounded-br-sm bg-accent px-3 py-2 text-sm text-on-accent">
                    {exchange.question}
                  </p>
                  {exchange.answer && (
                    <div className="mr-8 rounded-xl rounded-bl-sm border border-line bg-bg/60 px-3 py-2">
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

          <form onSubmit={onSubmit} className="flex border-t border-line">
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
              className="min-h-12 cursor-pointer bg-accent px-4 text-sm font-bold text-on-accent uppercase disabled:cursor-not-allowed disabled:opacity-60"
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
        className="float-button fixed start-5 bottom-5 z-40 flex cursor-pointer items-center gap-3 rounded-2xl border border-accent/60 bg-[#140d24]/90 py-2 ps-2 pe-4 text-start backdrop-blur-md hover:shadow-[0_10px_28px_rgb(133_76_230/0.45)]"
      >
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-accent text-sm font-extrabold text-white">
          DH
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold">{labels.open}</span>
          <span className="text-[0.7rem] text-muted">{labels.badge}</span>
        </span>
      </button>
    </div>
  );
}
