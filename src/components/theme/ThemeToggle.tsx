"use client";

import { themeStorageKey } from "./theme";

function toggleTheme() {
  const root = document.documentElement;
  const current =
    root.dataset.theme ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";

  root.dataset.theme = next;
  try {
    localStorage.setItem(themeStorageKey, next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex size-11 cursor-pointer items-center justify-center hover:text-accent-text"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 3a9 9 0 0 1 0 18V3Z" fill="currentColor" />
      </svg>
    </button>
  );
}
