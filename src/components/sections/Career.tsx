import { career } from "@/content/career";
import type { Locale } from "@/i18n/config";

import { SectionLabel } from "./SectionLabel";

/**
 * Newest first. One continuous line runs behind every entry: it fills from the top as
 * the page scrolls (--motion-progress, set in MotionRuntime) with a glowing dot at its tip.
 * Large screens use three columns (role, line, highlights); smaller screens stack the
 * entry to the right of the line.
 */
export function Career({ locale, label }: { locale: Locale; label: readonly string[] }) {
  const entries = [...career].reverse();

  return (
    <section id="career" aria-labelledby="career-title" className="frame py-16 md:py-24">
      <SectionLabel id="career-title" parts={label} />

      <div
        data-motion-scroll="timeline"
        className="relative mt-22 md:mt-30 lg:mt-38"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 start-[6px] z-0 w-[2px] bg-[oklab(0.2095_0.005_-0.019/0.2)] lg:start-1/2 lg:-translate-x-1/2"
        >
          <div className="career-line absolute inset-y-0 start-0 w-full origin-top rounded-full bg-gradient-to-b from-accent to-accent-3" />
          <div className="career-marker absolute inset-0">
            <div className="absolute bottom-[-6px] left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(133,76,230,0.8)]" />
          </div>
        </div>

        <ol className="relative flex flex-col gap-7 md:gap-10 lg:gap-24">
          {entries.map((entry) => {
            const [main, ...earlier] = entry.roles;
            if (!main) return null;
            const highlights = entry.highlights.map((highlight) => highlight[locale]);

            return (
              <li key={entry.id} data-motion-reveal="rise" className="group relative w-full">
                {/* Large screens: role and date | line | highlights. */}
                <div className="hidden w-full grid-cols-[1fr_auto_1fr] items-start gap-x-12 lg:grid xl:gap-x-20">
                  <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between xl:gap-4">
                    <div className="space-y-1">
                      <h3 className="text-2xl leading-tight font-bold transition-colors group-hover:text-accent-soft xl:text-[32px]">
                        {main.title[locale]}
                      </h3>
                      <p className="text-lg font-medium text-muted xl:text-xl">{entry.organization}</p>
                      {earlier.map((role) => (
                        <p key={role.title.en} className="text-sm text-muted">
                          {role.title[locale]} · {role.period[locale]}
                        </p>
                      ))}
                    </div>
                    <p className="shrink-0 text-xl leading-tight font-bold xl:text-[34px]">{main.period[locale]}</p>
                  </div>
                  <div className="relative z-10 flex w-[20px] justify-center pt-2" />
                  <ul className="flex flex-col gap-3">
                    {highlights.map((text) => (
                      <li key={text} className="flex items-start gap-3 text-lg leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[10px] size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Smaller screens: everything to the right of the line. */}
                <div className="relative flex max-w-3xl flex-col gap-2.5 ps-6 md:gap-3.5 md:ps-10 lg:hidden">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg leading-snug font-bold md:text-2xl">{main.title[locale]}</h3>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm md:text-base">
                      <p className="font-medium text-muted">{entry.organization}</p>
                      <span aria-hidden="true" className="text-accent">
                        ·
                      </span>
                      <p className="font-bold text-fg/90">{main.period[locale]}</p>
                    </div>
                    {earlier.map((role) => (
                      <p key={role.title.en} className="text-sm text-muted">
                        {role.title[locale]} · {role.period[locale]}
                      </p>
                    ))}
                  </div>
                  <ul className="flex flex-col gap-2 md:gap-2.5">
                    {highlights.map((text) => (
                      <li key={text} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted md:text-base">
                        <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
