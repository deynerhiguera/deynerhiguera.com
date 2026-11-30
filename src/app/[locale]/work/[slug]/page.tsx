import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCover } from "@/components/sections/ProjectCover";
import { Chips } from "@/components/ui/Chips";
import { projects } from "@/content/projects";
import { localeHref } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const position = projects.findIndex((project) => project.slug === slug);
  const project = projects[position];
  if (!project) notFound();
  return { project, number: String(position + 1).padStart(2, "0") };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const [{ locale }, { project }] = await Promise.all([getI18n(), findProject(params)]);

  return pageMetadata({
    locale,
    path: `/work/${project.slug}`,
    title: `${project.title[locale]} | ${site.name}`,
    description: project.summary[locale],
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const [{ locale, dictionary }, { project, number }] = await Promise.all([
    getI18n(),
    findProject(params),
  ]);
  const labels = dictionary.works;
  const back = `${localeHref(locale)}#work`;

  return (
    <article className="frame max-w-4xl py-12 md:py-20">
      <a href={back} className="inline-flex min-h-11 items-center text-sm font-bold underline">
        ← {labels.back}
      </a>
      <p className="mt-8 text-sm font-semibold text-accent-text uppercase">
        {number} · {labels[project.kind]} · {project.context}
      </p>
      <h1 className="mt-3 text-5xl display md:text-7xl">{project.title[locale]}</h1>
      <p className="mt-6 max-w-2xl text-xl text-muted">{project.summary[locale]}</p>

      <div className="mt-10">
        <ProjectCover
          project={project}
          number={number}
          locale={locale}
          sizes="(min-width: 56rem) 51rem, 100vw"
          priority
        />
      </div>

      {project.sections.map((section) => (
        <section key={section.title.en} className="mt-12 pt-6 rule-top">
          <h2 className="text-3xl display">{section.title[locale]}</h2>
          {section.body && <p className="mt-4 text-lg leading-relaxed">{section.body[locale]}</p>}
          {section.points && (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg">
              {section.points.map((point) => (
                <li key={point.en}>{point[locale]}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {project.stack.length > 0 && (
        <section className="mt-12 pt-6 rule-top">
          <h2 className="mb-4 text-3xl display">{labels.stack}</h2>
          <Chips items={project.stack} />
        </section>
      )}

      {project.repository && (
        <p className="mt-12">
          <a
            href={project.repository}
            rel="noopener"
            className="inline-flex min-h-12 items-center border-2 border-fg px-6 text-sm font-bold uppercase hover:bg-fg hover:text-bg"
          >
            {labels.repository}
          </a>
        </p>
      )}
    </article>
  );
}
