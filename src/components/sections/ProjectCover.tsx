import Image from "next/image";

import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";

type ProjectCoverProps = {
  project: Project;
  number: string;
  locale: Locale;
  sizes: string;
  priority?: boolean;
};

/** Screenshot when the project has one, otherwise a typographic cover. */
export function ProjectCover({ project, number, locale, sizes, priority }: ProjectCoverProps) {
  return (
    <div className="project-cover relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt[locale]}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="project-cover-fallback absolute inset-0 flex flex-col justify-end bg-[radial-gradient(30rem_20rem_at_80%_20%,rgb(133_76_230/0.45),transparent_70%),linear-gradient(150deg,#21153d,#0d0a1a)] p-6 md:p-10"
        >
          <span className="text-sm font-semibold tracking-[0.2em] text-white/60 uppercase">
            {number} · {project.context}
          </span>
          <span className="mt-2 max-w-lg text-3xl leading-none font-extrabold text-white uppercase md:text-5xl">
            {project.title[locale]}
          </span>
        </div>
      )}
    </div>
  );
}
