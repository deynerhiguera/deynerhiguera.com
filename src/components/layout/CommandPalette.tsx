"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import { filterCommands, type Command } from "@/lib/commands";
import { emailAddress } from "@/lib/email";

type CommandPaletteProps = {
  commands: Command[];
  labels: {
    open: string;
    title: string;
    placeholder: string;
    empty: string;
    close: string;
    copied: string;
    copyFailed: string;
  };
};

export function CommandPalette({ commands, labels }: CommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const listId = useId();
  const results = filterCommands(commands, query);
  const active = results[selected];

  function open() {
    setQuery("");
    setSelected(0);
    setStatus("");
    dialog.current?.showModal();
  }

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function run(command: Command) {
    if (command.type === "copy-email") {
      try {
        await navigator.clipboard.writeText(emailAddress());
        setStatus(labels.copied);
      } catch {
        setStatus(`${labels.copyFailed} ${emailAddress()}`);
      }
      return;
    }

    dialog.current?.close();
    // Wait for the dialog to restore focus before moving away.
    window.setTimeout(() => {
      if (command.type === "download") {
        const link = document.createElement("a");
        link.href = command.href;
        link.download = "";
        link.click();
      } else {
        window.location.assign(command.href);
      }
    });
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const count = results.length;
      if (count > 0) setSelected((selected + step + count) % count);
    } else if (event.key === "Enter" && active) {
      event.preventDefault();
      void run(active);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={labels.open}
        aria-keyshortcuts="Meta+K Control+K"
        title={labels.open}
        className="flex h-12 cursor-pointer items-center justify-center rounded-full border border-line px-4 text-sm font-bold hover:border-accent-2"
      >
        <span aria-hidden="true" className="px-1.5 py-0.5">
          ⌘K
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={labels.title}
        // Clicking the backdrop targets the dialog itself.
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="mx-auto mt-[12vh] w-[min(34rem,calc(100%-2rem))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-[0_0_60px_-10px_var(--accent)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex border-b border-line">
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
            aria-label={labels.placeholder}
            placeholder={labels.placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
              setStatus("");
            }}
            onKeyDown={onInputKeyDown}
            className="min-h-14 min-w-0 flex-1 bg-transparent px-4 text-base outline-offset-[-3px]"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-14 cursor-pointer px-4 text-sm font-bold uppercase hover:text-accent-text"
          >
            {labels.close}
          </button>
        </div>
        <ul id={listId} role="listbox" aria-label={labels.title} className="max-h-[50vh] overflow-y-auto">
          {results.map((command, index) => (
            <li
              key={command.id}
              id={`${listId}-${command.id}`}
              role="option"
              aria-selected={index === selected}
              onMouseMove={() => setSelected(index)}
              onClick={() => void run(command)}
              className="flex min-h-12 cursor-pointer items-center px-4 font-semibold aria-selected:bg-accent aria-selected:text-on-accent"
            >
              {command.label}
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="p-4 text-muted">{labels.empty}</p>}
        <p role="status" className="px-4 text-sm font-semibold empty:hidden">
          {status}
        </p>
      </dialog>
    </>
  );
}
