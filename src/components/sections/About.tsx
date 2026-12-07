import { SplitText } from "@/components/motion/SplitText";
import { certifications, education, interests, languages } from "@/content/education";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type AboutProps = {
  locale: Locale;
  labels: Dictionary["about"];
  sectionLabel: string;
  title: string;
  portraitCaption: string;
};

/**
 * Portrait and roles. On scroll the portrait opens from a horizontal slit
 * (--portrait-inset) and, as the section leaves, it lifts and shrinks slightly
 * (--motion-exit); both values come from MotionRuntime.
 */
export function About({ locale, labels, sectionLabel, title, portraitCaption }: AboutProps) {
  const roles = profile.title[locale].split(" · ");
  const last = roles.at(-1) ?? "";
  const leading = roles.slice(0, -1).map((role) => `${role}, `).join("");
  const [lead, ...rest] = profile.about;
  const facts = [
    { title: labels.education, lines: education.map((item) => `${item.program[locale]} · ${item.school}`) },
    { title: labels.certifications, lines: certifications.map((item) => `${item.name} · ${item.year}`) },
    { title: labels.languages, lines: languages.map((item) => item[locale]) },
    { title: labels.beyond, lines: interests.map((item) => item[locale]) },
  ];

  return (
    <section
      id="about"
      aria-label={title}
      data-motion-scroll="about"
      className="relative z-10 w-full overflow-y-clip rounded-b-3xl bg-bg px-[3%] py-10"
    >
      <div className="about-inner">
        <div className="hidden overflow-hidden lg:block">
          <svg
            data-motion-reveal="start"
            aria-hidden="true"
            viewBox="6 6 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-20 text-muted"
          >
            <path d="m7 7 10 10m0-10v10H7" />
          </svg>
        </div>

        <div className="grid grid-cols-12 items-start gap-y-7 md:items-center md:gap-x-8 md:gap-y-10 lg:items-end lg:gap-x-10 lg:gap-y-12">
          <div
            data-motion-scroll="portrait"
            className="portrait-clip pointer-events-none relative col-span-full aspect-[1/1.5] overflow-hidden rounded-lg select-none md:col-span-5 md:aspect-[4/5] lg:col-span-4 lg:aspect-[1/1.5]"
          >
            {/* Stand-in until a photo is provided; the clip applies to this layer. */}
            <div className="portrait-media absolute inset-0 flex items-end rounded-lg bg-[radial-gradient(25rem_20rem_at_30%_20%,rgb(133_76_230/0.55),transparent_70%),linear-gradient(160deg,#21153d,#0d0a1a)] p-8">
              <span aria-hidden="true" className="text-[9rem] leading-none font-extrabold text-white/90">
                DH
              </span>
              <span className="absolute top-4 left-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white/80">
                {portraitCaption}
              </span>
            </div>
          </div>

          <div className="col-span-full md:col-span-7 lg:col-span-7 lg:col-start-6">
            <h2
              data-motion-reveal="letters"
              className="text-3xl leading-tight font-extrabold uppercase md:text-4xl md:leading-[1.08] lg:text-[length:var(--heading-1-alt)] lg:leading-none"
            >
              <SplitText text={leading} />
              <span className="text-accent">
                <SplitText text={`${last}/`} />
              </span>
            </h2>
            <p className="relative mb-6 w-full max-w-[40ch] text-base leading-snug font-medium text-balance md:mb-7 md:text-lg lg:mb-10 lg:text-[length:var(--heading-4)]">
              {lead?.[locale]}
            </p>

            <div className="flex flex-col justify-start gap-3 text-muted sm:flex-row sm:gap-10 md:flex-col md:gap-3 lg:flex-row lg:gap-12 xl:gap-20">
              <p className="shrink-0 pt-2 text-[10px] tracking-widest text-muted/80 uppercase">( {sectionLabel} )</p>
              <div className="w-full text-sm leading-relaxed text-balance sm:max-w-[40ch] md:max-w-none md:text-[15px] lg:max-w-[40ch] lg:text-[length:var(--heading-6)]">
                {rest.map((paragraph, index) => (
                  <p key={paragraph.en} className={index > 0 ? "mt-4 md:mt-6" : undefined}>
                    {paragraph[locale]}
                  </p>
                ))}
                <dl className="mt-6 grid gap-5 sm:grid-cols-2 md:mt-8">
                  {facts.map((fact) => (
                    <div key={fact.title}>
                      <dt className="text-[10px] font-semibold tracking-widest text-accent-soft uppercase">{fact.title}</dt>
                      {fact.lines.map((line) => (
                        <dd key={line} className="mt-1 text-sm text-fg/90">
                          {line}
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
