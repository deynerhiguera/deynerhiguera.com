import { career, unknown } from "../../content/career.ts";
import { certifications, education, interests, languages } from "../../content/education.ts";
import { profile } from "../../content/profile.ts";
import { projects } from "../../content/projects.ts";
import { skillGroups } from "../../content/skills.ts";
import type { Text } from "../../content/types.ts";
import type { Locale } from "../../i18n/config.ts";

/** One retrievable fact sheet. `search` holds both languages. */
export type Chunk = { id: string; text: Text; search: string };

type Lines = (locale: Locale) => string[];

/** Extra words visitors use that the content itself may not contain. */
function chunk(id: string, keywords: string, lines: Lines): Chunk {
  const text = {
    en: lines("en")
      .filter((line) => !line.includes(unknown))
      .join("\n"),
    es: lines("es")
      .filter((line) => !line.includes(unknown))
      .join("\n"),
  };
  return { id, text, search: `${keywords}\n${text.en}\n${text.es}` };
}

export const overviewId = "profile";

export const knowledge: Chunk[] = [
  chunk(overviewId, "who about role today current job quién perfil hoy actual cargo", (l) => [
    `${profile.name}. ${profile.title[l]}. ${profile.location[l]}.`,
    ...profile.about.map((paragraph) => paragraph[l]),
  ]),
  ...career.map((entry) =>
    chunk(`career-${entry.id}`, "experience work job experiencia trabajo empresa", (l) => [
      entry.organization,
      ...entry.roles.map((role) =>
        role.period[l] === unknown ? role.title[l] : `${role.title[l]} (${role.period[l]})`,
      ),
      ...entry.highlights.map((highlight) => highlight[l]),
      entry.stack.join(", "),
    ]),
  ),
  ...projects.map((project) =>
    chunk(`project-${project.slug}`, "project built proyecto construyó destacado", (l) => [
      `${project.title[l]} (${project.context})`,
      project.summary[l],
      ...project.sections.flatMap((section) => [
        ...(section.body ? [`${section.title[l]}: ${section.body[l]}`] : []),
        ...(section.points?.map((point) => point[l]) ?? []),
      ]),
      project.stack.join(", "),
      project.repository ?? "",
    ]),
  ),
  chunk("skills", "skills stack technologies knows habilidades tecnologías sabe maneja", (l) =>
    skillGroups.map(
      (group) =>
        `${group.title[l]}: ${group.items.map((item) => (typeof item === "string" ? item : item[l])).join(", ")}`,
    ),
  ),
  chunk(
    "education",
    "study university degree certificate estudios universidad carrera certificación",
    (l) => [
      ...education.map((item) => `${item.program[l]}, ${item.school}. ${item.detail[l]}`),
      ...certifications.map((item) => `${item.issuer} ${item.name} (${item.year})`),
    ],
  ),
  chunk(
    "personal",
    "language english spanish hobby sport contact email idioma inglés deporte contacto correo",
    (l) => [
      ...languages.map((item) => item[l]),
      ...interests.map((item) => item[l]),
      l === "en"
        ? "To get in touch, use the copy email button in the contact section."
        : "Para contactar, usa el botón de copiar correo en la sección de contacto.",
      `GitHub: ${profile.github}`,
      `LinkedIn: ${profile.linkedin}`,
    ],
  ),
];
