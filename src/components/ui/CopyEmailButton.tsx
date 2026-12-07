"use client";

import { useState, type ReactNode } from "react";

import { emailAddress } from "@/lib/email";

type CopyEmailButtonProps = {
  labels: { copyEmail: string; copied: string; copyFailed: string };
  className?: string;
  /** Shows only this icon; the label stays available to screen readers. */
  icon?: ReactNode;
  children?: ReactNode;
};

export function CopyEmailButton({ labels, className, icon, children }: CopyEmailButtonProps) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(emailAddress());
      setStatus(labels.copied);
    } catch {
      setStatus(`${labels.copyFailed} ${emailAddress()}`);
    }
  }

  const button = (
    <button
      type="button"
      onClick={copy}
      title={icon ? labels.copyEmail : undefined}
      aria-label={icon ? labels.copyEmail : undefined}
      className={
        className ??
        "cta-space-btn cursor-pointer"
      }
    >
      {icon ?? children ?? labels.copyEmail}
    </button>
  );

  if (icon) {
    return (
      <span className="relative inline-flex">
        {button}
        <span
          role="status"
          className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold whitespace-nowrap empty:hidden"
        >
          {status}
        </span>
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {button}
      <p role="status" className="text-sm font-semibold empty:sr-only">
        {status}
      </p>
    </div>
  );
}
