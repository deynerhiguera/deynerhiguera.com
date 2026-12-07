import type { ReactNode } from "react";

import { career, unknown } from "@/content/career";
import { certifications, education, interests, languages } from "@/content/education";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

type Text = string | { en: string; es: string };

/** Highlights printed per role, newest role first, so the sheet fits one page. */
const highlightLimit: Record<string, number> = { optimal: 6, munia: 4, zuli: 3 };

/** Section heading: bold small caps with a thin rule underneath. */
function Heading({ children }: { children: string }) {
  return (
    <h2 className="mt-3 mb-1 border-b border-black pb-px text-[11pt] font-bold tracking-wide uppercase">
      {children}
    </h2>
  );
}

/** Text on the left, dates (or a detail) flush right. */
function Row({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <div>{left}</div>
      {right ? <div className="shrink-0 text-right">{right}</div> : null}
    </div>
  );
}

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The downloadable resume in the Harvard format: one column, serif, black on white,
 * centered header, then Experience, Education and Skills & Interests.
 */
export function CvSheet({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cv, about } = dictionary;
  const text = (item: Text) => (typeof item === "string" ? item : item[locale]);
  // Entries without confirmed dates stay off the printed resume.
  const experience = career
    .filter((entry) => entry.roles.every((role) => role.period[locale] !== unknown))
    .reverse();

  return (
    <article className="cv-sheet mx-auto w-[210mm] max-w-full bg-white px-[15mm] py-[12mm] text-[10pt] leading-[1.3] text-black">
      <header className="text-center">
        <h1 className="text-[18pt] font-bold">{profile.name}</h1>
        <p className="mt-0.5">
          {profile.location[locale]} • {bare(site.url)} • {bare(profile.github)} •{" "}
          <a href={profile.linkedin}>LinkedIn</a>
        </p>
      </header>

      <section>
        <Heading>{cv.experience}</Heading>
        {experience.map((entry) => (
          <div key={entry.id} className="mb-2 break-inside-avoid">
            <Row left={<strong>{entry.organization}</strong>} />
            {entry.roles.map((role) => (
              <Row key={role.title.en} left={<em>{role.title[locale]}</em>} right={role.period[locale]} />
            ))}
            <ul className="mt-0.5 list-disc pl-5">
              {entry.highlights.slice(0, highlightLimit[entry.id]).map((highlight) => (
                <li key={highlight.en}>{highlight[locale]}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <Heading>{about.education}</Heading>
        {education.map((item) => (
          <div key={item.school} className="mb-1">
            <Row left={<strong>{item.school}</strong>} />
            <Row left={<em>{item.program[locale]}</em>} right={item.detail[locale]} />
          </div>
        ))}
      </section>

      <section>
        <Heading>{cv.skills}</Heading>
        {skillGroups.map((group) => (
          <p key={group.id}>
            <strong>{group.title[locale]}: </strong>
            {group.items.map(text).join(", ")}
          </p>
        ))}
        <p>
          <strong>{about.certifications}: </strong>
          {certifications.map((item) => `${item.issuer} ${item.name} (${item.year})`).join("; ")}
        </p>
        <p>
          <strong>{cv.spokenLanguages}: </strong>
          {languages.map(text).join("; ")}
        </p>
        <p>
          <strong>{cv.interests}: </strong>
          {interests.map(text).join("; ")}
        </p>
      </section>
    </article>
  );
}
