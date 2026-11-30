"use client";

import { useState } from "react";

import { emailAddress } from "@/lib/email";

type CopyEmailButtonProps = {
  labels: { copyEmail: string; copied: string; copyFailed: string };
  className?: string;
};

export function CopyEmailButton({ labels, className }: CopyEmailButtonProps) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(emailAddress());
      setStatus(labels.copied);
    } catch {
      setStatus(`${labels.copyFailed} ${emailAddress()}`);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={copy}
        className={
          className ??
          "min-h-12 cursor-pointer border-2 border-accent bg-accent px-6 text-sm font-bold text-on-accent uppercase hover:border-fg hover:bg-fg hover:text-bg"
        }
      >
        {labels.copyEmail}
      </button>
      <p role="status" className="text-sm font-semibold">
        {status}
      </p>
    </div>
  );
}
