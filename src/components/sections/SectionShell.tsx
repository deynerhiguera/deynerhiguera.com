import type { ReactNode } from "react";

import type { SectionId } from "@/lib/site";

type SectionShellProps = {
  id: SectionId;
  index: number;
  title: string;
  children: ReactNode;
};

/** Numbered editorial block used by every home page section. */
export function SectionShell({ id, index, title, children }: SectionShellProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-32 md:scroll-mt-20">
      <div className="frame">
        <div className="grid gap-6 py-16 rule-top md:grid-cols-[12rem_1fr] md:py-24">
          <p aria-hidden="true" className="text-7xl text-accent-text display md:text-8xl">
            {String(index).padStart(2, "0")}
          </p>
          <div>
            <h2 id={headingId} className="text-4xl display md:text-6xl">
              {title}
            </h2>
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
