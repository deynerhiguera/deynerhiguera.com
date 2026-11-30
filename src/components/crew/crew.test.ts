import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { planBuild, progress, sampleCursor, type BuildTarget } from "./plan.ts";
import { groupLines, typedState, type CharBox } from "./typing.ts";

const box = (x: number): BuildTarget => ({
  kind: "box",
  x,
  y: 0,
  width: 100,
  height: 50,
  chars: [],
});

/** Two lines of three 10px characters, with overlapping line boxes. */
const chars: CharBox[] = [0, 1, 2, 3, 4, 5].map((i) => {
  const left = (i % 3) * 10;
  const top = i < 3 ? 0 : 20;
  return { left, right: left + 10, top, bottom: top + 24 };
});

describe("planBuild", () => {
  const targets = Array.from({ length: 9 }, (_, i) => box(i * 120));

  it("never exceeds the budget", () => {
    const plan = planBuild(targets, 5, 1500);
    assert.ok(plan.duration <= 1500.001);
    assert.ok(plan.steps.every((step) => step.end <= 1500.001));
  });

  it("gives each cursor one job at a time", () => {
    const plan = planBuild(targets, 3, 3000);
    for (let cursor = 0; cursor < 3; cursor += 1) {
      const own = plan.steps.filter((step) => step.cursor === cursor);
      own.slice(1).forEach((step, i) => assert.ok(step.moveStart >= own[i]!.end - 0.001));
    }
  });

  it("honors a preferred cursor and ignores one outside the crew", () => {
    const plan = planBuild(
      [
        { ...box(0), preferredCursor: 2 },
        { ...box(1), preferredCursor: 4 },
      ],
      3,
      3000,
    );
    assert.equal(plan.steps[0]!.cursor, 2);
    assert.ok(plan.steps[1]!.cursor < 3);
  });

  it("moves a cursor from its spawn point to the finished corner", () => {
    const plan = planBuild([box(40)], 1, 3000);
    const spawn = { x: -5, y: -5 };
    const start = sampleCursor(plan, [box(40)], 0, spawn, 0);
    const end = sampleCursor(plan, [box(40)], 0, spawn, plan.duration);

    assert.deepEqual({ x: start.x, y: start.y }, spawn);
    assert.deepEqual({ x: end.x, y: end.y }, { x: 140, y: 50 });
    assert.equal(progress(plan.steps[0]!, plan.duration), 1);
  });
});

describe("typing", () => {
  const size = { width: 30, height: 44 };

  it("detects visual lines", () => {
    assert.deepEqual(
      groupLines(chars).map((line) => line.chars.length),
      [3, 3],
    );
  });

  it("hides everything before the first character", () => {
    assert.equal(typedState(chars, 0, size, 5).clipPath, "inset(0px 100% 100% 0px)");
  });

  it("clips the first line at the caret", () => {
    const state = typedState(chars, 2, size, 5);
    assert.equal(state.clipPath, "polygon(-5px -5px, 20px -5px, 20px 22px, -5px 22px)");
    assert.equal(state.caret.x, 20);
  });

  it("keeps finished lines visible while typing the next one", () => {
    const state = typedState(chars, 4, size, 5);
    assert.equal(
      state.clipPath,
      "polygon(-5px -5px, 35px -5px, 35px 22px, 10px 22px, 10px 49px, -5px 49px)",
    );
  });
});
