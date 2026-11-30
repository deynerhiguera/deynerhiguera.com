import { Chips } from "@/components/ui/Chips";
import { career, currentYear, roadmap } from "@/content/career";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Dot on the timeline's vertical rule. */
function Marker({ filled }: { filled: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1.5 -left-[11px] size-4 border-2 border-fg ${filled ? "bg-fg" : "bg-bg"}`}
    />
  );
}

export function Career({ locale, labels }: { locale: Locale; labels: Dictionary["career"] }) {
  return (
    <ol className="ml-2">
      {career.map((entry) => (
        <li key={entry.id} className="relative border-l-4 border-fg pb-12 pl-6 md:pl-10">
          <Marker filled />
          <div data-build="box">
            <h3 className="text-3xl display">{entry.organization}</h3>
            <ul className="mt-2 space-y-1">
              {entry.roles.map((role) => (
                <li key={role.title.en}>
                  <span className="font-semibold">{role.title[locale]}</span>
                  <span className="block text-sm font-semibold text-accent-text">
                    {role.period[locale]}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-muted">
              {entry.highlights.map((highlight) => (
                <li key={highlight.en}>{highlight[locale]}</li>
              ))}
            </ul>
            {entry.stack.length > 0 && (
              <div className="mt-4">
                <Chips items={entry.stack} label={labels.stack} />
              </div>
            )}
          </div>
        </li>
      ))}

      <li className="relative border-l-4 border-fg pb-10 pl-6 md:pl-10">
        <span
          aria-hidden="true"
          className="absolute top-1 -left-[14px] size-6 rounded-full border-4 border-bg bg-accent ring-2 ring-accent"
        />
        <p
          data-build="box"
          data-build-by="deyner"
          className="w-fit bg-accent px-3 py-1 text-lg text-on-accent display"
        >
          {labels.youAreHere} · {currentYear}
        </p>
      </li>

      {roadmap.map((step) => (
        <li
          key={step.year}
          className="relative border-l-4 border-dashed border-fg pb-6 pl-6 last:pb-0 md:pl-10"
        >
          <Marker filled={false} />
          <div data-build="box" className="max-w-3xl border-2 border-dashed border-fg p-4">
            <h3 className="text-3xl display">
              {step.year} <span className="sr-only">{labels.planned}</span>
            </h3>
            <p className="mt-1 text-sm text-muted">{step.goal[locale]}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
