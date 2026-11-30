import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/** Files whose changes make the downloadable resume stale. */
const sources = [
  "src/content/career.ts",
  "src/content/education.ts",
  "src/content/profile.ts",
  "src/content/skills.ts",
  "src/components/cv/CvSheet.tsx",
  "src/i18n/dictionaries/en.ts",
  "src/i18n/dictionaries/es.ts",
];

export const hashFile = "public/downloads/cv-sources.sha256";

export function cvSourcesHash() {
  const hash = createHash("sha256");
  for (const file of sources) hash.update(file).update(readFileSync(file));
  return hash.digest("hex");
}
