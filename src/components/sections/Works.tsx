import { SplitText } from "@/components/motion/SplitText";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { projects } from "@/content/projects";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

import { ProjectCover } from "./ProjectCover";

type WorksProps = {
  locale: Locale;
  labels: Dictionary["works"];
  home: Dictionary["home"]["works"];
};

export function Works({ locale, labels, home }: WorksProps) {
  const [first, second] = home.title;

  return (
    <section id="work" aria-labelledby="work-title" className="bg-bg-2 frame pt-16 pb-20 md:pt-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <h2
          id="work-title"
          data-motion-reveal="letters"
          className="text-[length:var(--heading-1)] leading-none font-bold uppercase lg:col-span-7"
        >
          <SplitText text={first ?? ""} />{" "}
          <span className="text-accent">
            <SplitText text={second ?? ""} />
          </span>{" "}
          /
        </h2>
        <p
          data-motion-reveal="rise"
          className="self-end text-[clamp(1.25rem,2vw,1.9rem)] leading-snug text-muted lg:col-span-5"
        >
          {home.lead}
        </p>
      </div>

      <div className="relative mt-16 grid gap-10 md:grid-cols-[auto_1fr] lg:mt-[10%] lg:grid-cols-12">
        <div className="sticky top-24 hidden h-fit overflow-hidden text-[clamp(3.75rem,17vw,17rem)] leading-[0.85] font-semibold tracking-tight md:block lg:col-span-5">
          <span data-works-index className="works-index block">
            01.
          </span>
        </div>

        <div className="grid min-w-0 gap-24 lg:col-span-7">
          {projects.map((project, position) => {
            const number = String(position + 1).padStart(2, "0");
            const href = localeHref(locale, `/work/${project.slug}`);
            return (
              <article
                key={project.slug}
                data-work-index={position + 1}
                data-motion-reveal="scale"
                className="flex min-w-0 flex-col"
              >
                <a href={href} tabIndex={-1} aria-hidden="true">
                  <ProjectCover
                    project={project}
                    number={number}
                    locale={locale}
                    sizes="(min-width: 64rem) 50rem, 100vw"
                  />
                </a>
                <div className="mt-6 flex flex-1 flex-col">
                  <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase md:hidden">{number}.</p>
                  <h3 className="text-[length:var(--heading-3)] leading-[1.6] font-bold break-words uppercase">
                    <a href={href} className="transition-colors hover:text-accent-soft">
                      {project.title[locale]}
                    </a>
                  </h3>
                  <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted">{project.summary[locale]}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                    <a
                      href={href}
                      className="inline-flex min-h-10 items-center rounded-full border border-accent/70 px-5 transition-colors hover:bg-accent/20"
                    >
                      {home.details}
                      <span className="sr-only"> - {project.title[locale]}</span>
                    </a>
                    {project.repository && (
                      <a
                        href={project.repository}
                        rel="noopener"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-5 text-white transition-colors hover:bg-accent-2"
                      >
                        {labels.repository}
                        <ArrowUpRightIcon />
                        <span className="sr-only"> - {project.title[locale]}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
