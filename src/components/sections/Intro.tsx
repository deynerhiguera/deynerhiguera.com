import { cvDownloadHref } from "@/content/cv";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

import { Portrait } from "./Portrait";

const cta = "flex min-h-12 items-center border-2 px-6 text-sm font-bold uppercase";

export function Intro({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { intro } = dictionary;

  return (
    <section data-crew-section aria-labelledby="intro-title">
      <div className="frame grid items-center gap-12 py-10 md:py-14 lg:grid-cols-[1fr_20rem]">
        <div>
          <p
            data-build="text"
            className="w-fit text-sm font-semibold tracking-widest text-accent-text uppercase"
          >
            {intro.role}
          </p>
          <h1
            id="intro-title"
            data-build="text"
            data-build-by="deyner"
            className="mt-4 w-fit text-[clamp(4rem,17vw,8.5rem)] display"
          >
            <span className="block">Deyner</span> <span className="block">Higuera</span>
          </h1>
          <p data-build="text" lang="en" className="mt-6 w-fit max-w-xl text-xl text-muted md:text-2xl">
            {intro.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              data-build="box"
              className={`${cta} border-accent bg-accent text-on-accent hover:border-fg hover:bg-fg hover:text-bg`}
            >
              {intro.viewWork}
            </a>
            <a
              href="#contact"
              data-build="box"
              className={`${cta} border-fg hover:bg-fg hover:text-bg`}
            >
              {intro.contact}
            </a>
            <a
              href={cvDownloadHref(locale)}
              download
              data-build="box"
              className={`${cta} border-fg hover:bg-fg hover:text-bg`}
            >
              {intro.downloadCv}
            </a>
          </div>
        </div>

        <Portrait caption={intro.portraitPending} />

        <ul aria-label={intro.statsLabel} className="grid grid-cols-3 gap-4 lg:col-span-2">
          {intro.stats.map((stat) => (
            <li key={stat.label} data-build="box" className="flex min-w-0 flex-col pt-3 rule-top">
              <span className="text-5xl display md:text-6xl">{stat.value}</span>
              <span className="mt-1 text-sm text-muted">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
