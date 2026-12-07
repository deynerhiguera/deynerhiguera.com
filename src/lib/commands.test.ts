import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { filterCommands, type Command } from "./commands.ts";

const commands: Command[] = [
  { id: "about", label: "Ir a Sobre mí", type: "link", href: "#about" },
  { id: "email", label: "Copiar correo", type: "copy-email" },
];

describe("filterCommands", () => {
  it("returns everything for an empty query", () => {
    assert.equal(filterCommands(commands, "  ").length, 2);
  });

  it("ignores accents, case and word order", () => {
    assert.deepEqual(
      filterCommands(commands, "MI sobre").map((command) => command.id),
      ["about"],
    );
  });

  it("returns nothing when a word is missing", () => {
    assert.equal(filterCommands(commands, "correo mapa").length, 0);
  });
});
