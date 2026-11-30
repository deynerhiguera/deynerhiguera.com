import { certifications, education, interests, languages } from "@/content/education";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function About({ locale, labels }: { locale: Locale; labels: Dictionary["about"] }) {
  const facts = [
    {
      title: labels.education,
      lines: education.map((item) => ({
        main: item.program[locale],
        note: `${item.school} · ${item.detail[locale]}`,
      })),
    },
    {
      title: labels.certifications,
      lines: certifications.map((item) => ({
        main: item.name,
        note: `${item.issuer} · ${item.year}`,
      })),
    },
    { title: labels.languages, lines: languages.map((item) => ({ main: item[locale], note: "" })) },
    { title: labels.beyond, lines: interests.map((item) => ({ main: item[locale], note: "" })) },
  ];

  return (
    <>
      <div data-build="box" className="max-w-3xl space-y-4 text-lg leading-relaxed">
        {profile.about.map((paragraph) => (
          <p key={paragraph.en}>{paragraph[locale]}</p>
        ))}
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.title} data-build="box" className="border-t-2 border-fg pt-4">
            <h3 className="text-xl display">{fact.title}</h3>
            <ul className="mt-3 space-y-3">
              {fact.lines.map((line) => (
                <li key={line.main}>
                  <p className="font-semibold">{line.main}</p>
                  {line.note && <p className="text-sm text-muted">{line.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
