import { Chips } from "@/components/ui/Chips";
import { projects } from "@/content/projects";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

import { ProjectCover } from "./ProjectCover";

export function Works({ locale, labels }: { locale: Locale; labels: Dictionary["works"] }) {
  return (
    <ol className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
      {projects.map((project, position) => {
        const number = String(position + 1).padStart(2, "0");

        return (
          <li key={project.slug} className="group relative flex flex-col gap-4">
            <div data-build="image">
              <ProjectCover
                project={project}
                number={number}
                locale={locale}
                sizes="(min-width: 64rem) 28rem, 100vw"
              />
            </div>
            <div data-build="box" className="flex flex-col items-start gap-3">
              <p className="text-sm font-semibold text-accent-text uppercase">
                {number} · {labels[project.kind]}
              </p>
              <h3 className="text-3xl display">
                {/* The stretched link makes the whole card clickable. */}
                <a
                  href={localeHref(locale, `/work/${project.slug}`)}
                  className="after:absolute after:inset-0 group-hover:text-accent-text"
                >
                  {project.title[locale]}
                </a>
              </h3>
              <p className="text-muted">{project.summary[locale]}</p>
              <Chips items={project.stack} label={labels.stack} />
              <p aria-hidden="true" className="text-sm font-bold uppercase underline">
                {labels.viewCase}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
