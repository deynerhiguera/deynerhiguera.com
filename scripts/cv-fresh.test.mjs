import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";

import { cvSourcesHash, hashFile } from "./cv-sources.mjs";

it("the downloadable resume matches the current content", () => {
  assert.equal(
    readFileSync(hashFile, "utf8").trim(),
    cvSourcesHash(),
    "Resume content changed: run `npm run build && npm run cv:pdf`",
  );
});

it("the downloadable resume fits on one page", () => {
  for (const locale of ["EN", "ES"]) {
    const pdf = readFileSync(`public/downloads/Deyner-Higuera-CV-${locale}.pdf`, "latin1");
    assert.equal(pdf.match(/\/Type\s*\/Page[^s]/g)?.length, 1, `${locale} resume page count`);
  }
});
