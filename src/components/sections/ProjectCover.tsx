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
    <div className="relative aspect-[3/2] overflow-hidden border-4 border-fg bg-accent">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt[locale]}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover object-left-top"
        />
      ) : (
        <p aria-hidden="true" className="flex h-full items-end p-4 text-9xl text-on-accent display">
          {number}
        </p>
      )}
    </div>
  );
}
