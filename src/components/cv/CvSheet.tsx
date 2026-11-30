import { career, unknown } from "@/content/career";
import { certifications, education, languages } from "@/content/education";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

/** Highlights printed per role, newest role first, so the sheet fits one page. */
const highlightLimit: Record<string, number> = { optimal: 6, munia: 4, zuli: 3 };

function Heading({ children }: { children: string }) {
  return <h2 className="mb-1.5 border-b-2 border-fg pb-0.5 text-[12pt] display">{children}</h2>;
}

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

export function CvSheet({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cv, about } = dictionary;
  // Entries without confirmed dates stay off the printed resume.
  const experience = career
    .filter((entry) => entry.roles.every((role) => role.period[locale] !== unknown))
    .reverse();

  return (
    <article className="cv-sheet mx-auto w-[210mm] max-w-full bg-bg p-[10mm] text-[9.2pt] leading-[1.38] text-fg">
      <header className="mb-3 border-b-[5px] border-fg pb-2">
        <h1 className="text-[28pt] display">{profile.name}</h1>
        <p className="mt-1 text-[11pt] font-semibold text-accent-text">{profile.title[locale]}</p>
        <p className="mt-1">
          {profile.location[locale]} · {bare(site.url)} · {bare(profile.github)} ·{" "}
          <a href={profile.linkedin}>LinkedIn</a>
        </p>
      </header>

      <section className="mb-3">
        <Heading>{cv.summary}</Heading>
        <p>{profile.about[0]?.[locale]}</p>
      </section>

      <div className="grid gap-x-5 gap-y-3 sm:grid-cols-[minmax(0,1fr)_58mm] print:grid-cols-[minmax(0,1fr)_58mm]">
        <section>
          <Heading>{cv.experience}</Heading>
          {experience.map((entry) => (
            <div key={entry.id} className="mb-2.5">
              <h3 className="text-[10pt] font-bold">{entry.organization}</h3>
              {entry.roles.map((role) => (
                <p key={role.title.en} className="font-semibold">
                  {role.title[locale]}{" "}
                  <span className="font-normal text-muted">· {role.period[locale]}</span>
                </p>
              ))}
              <ul className="mt-1 list-disc space-y-0.5 pl-3.5">
                {entry.highlights.slice(0, highlightLimit[entry.id]).map((highlight) => (
                  <li key={highlight.en}>{highlight[locale]}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="space-y-3">
          <section>
            <Heading>{cv.skills}</Heading>
            {skillGroups.map((group) => (
              <p key={group.id} className="mb-1">
                <strong>{group.title[locale]}: </strong>
                {group.items
                  .map((item) => (typeof item === "string" ? item : item[locale]))
                  .join(", ")}
              </p>
            ))}
          </section>
          <section>
            <Heading>{about.education}</Heading>
            {education.map((item) => (
              <p key={item.school} className="mb-1">
                <strong>{item.program[locale]}</strong>
                <br />
                {item.school} · {item.detail[locale]}
              </p>
            ))}
          </section>
          <section>
            <Heading>{about.certifications}</Heading>
            {certifications.map((item) => (
              <p key={item.name}>
                {item.issuer} {item.name} · {item.year}
              </p>
            ))}
          </section>
          <section>
            <Heading>{about.languages}</Heading>
            <p>{languages.map((item) => item[locale]).join(" · ")}</p>
          </section>
        </div>
      </div>
    </article>
  );
}
