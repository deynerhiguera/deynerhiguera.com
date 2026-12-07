import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";

import { skillGroups } from "./skills.ts";
import { stackLogos } from "./stackLogos.ts";

test("every skill has a logo file", () => {
  for (const group of skillGroups) {
    for (const item of group.items) {
      const skill = typeof item === "string" ? item : item.en;
      const file = stackLogos[skill];
      assert.ok(file, `no logo for "${skill}"`);
      assert.ok(existsSync(`public/logos/${file}.svg`), `missing public/logos/${file}.svg`);
    }
  }
});
