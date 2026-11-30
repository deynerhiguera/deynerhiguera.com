import { typedState, type CharBox } from "./typing.ts";

export type BuildKind = "text" | "box" | "image";

export type Point = { x: number; y: number };

/** Geometry of one element to build, relative to its section. */
export type BuildTarget = {
  kind: BuildKind;
  x: number;
  y: number;
  width: number;
  height: number;
  chars: readonly CharBox[];
  /** Index of the cursor that should build it, when it matters. */
  preferredCursor?: number;
};

export type Step = {
  target: number;
  cursor: number;
  moveStart: number;
  actionStart: number;
  end: number;
};

export type Plan = { steps: Step[]; duration: number };

const moveDuration = 340;
/** Minimum delay between two steps starting, so the build reads in order. */
const stagger = 190;

function actionDuration(target: BuildTarget) {
  if (target.kind === "text") return Math.min(950, Math.max(300, target.chars.length * 32));
  return target.kind === "image" ? 620 : 420;
}

/**
 * Shares the targets among the cursors, in order, and compresses the timeline
 * when it would not fit in the budget.
 */
export function planBuild(
  targets: readonly BuildTarget[],
  cursorCount: number,
  budget: number,
): Plan {
  const freeAt = Array.from({ length: Math.max(1, cursorCount) }, () => 0);
  let earliest = 0;

  const steps = targets.map((target, index): Step => {
    const preferred = target.preferredCursor;
    const cursor =
      preferred !== undefined && preferred < freeAt.length
        ? preferred
        : freeAt.indexOf(Math.min(...freeAt));
    const moveStart = Math.max(freeAt[cursor]!, earliest);
    const actionStart = moveStart + moveDuration;
    const end = actionStart + actionDuration(target);

    freeAt[cursor] = end;
    earliest = moveStart + stagger;
    return { target: index, cursor, moveStart, actionStart, end };
  });

  const natural = Math.max(0, ...steps.map((step) => step.end));
  const scale = natural > budget ? budget / natural : 1;

  return {
    duration: natural * scale,
    steps: steps.map((step) => ({
      ...step,
      moveStart: step.moveStart * scale,
      actionStart: step.actionStart * scale,
      end: step.end * scale,
    })),
  };
}

export function progress(step: Step, time: number) {
  return clamp((time - step.actionStart) / (step.end - step.actionStart));
}

/** Where the cursor holding a target is when its action is `amount` complete. */
export function pointOnTarget(target: BuildTarget, amount: number): Point {
  if (target.kind === "text") {
    const { caret } = typedState(
      target.chars,
      Math.round(amount * target.chars.length),
      target,
      0,
    );
    return { x: target.x + caret.x, y: target.y + caret.y + caret.height / 2 };
  }

  const eased = easeInOut(amount);
  return { x: target.x + target.width * eased, y: target.y + target.height * eased };
}

export type CursorState = Point & {
  /** Step in progress, if the cursor is currently building something. */
  active: Step | null;
};

export function sampleCursor(
  plan: Plan,
  targets: readonly BuildTarget[],
  cursor: number,
  spawn: Point,
  time: number,
): CursorState {
  let from = spawn;

  for (const step of plan.steps) {
    if (step.cursor !== cursor) continue;
    const target = targets[step.target]!;

    if (time < step.moveStart) break;
    if (time < step.actionStart) {
      const amount = easeInOut((time - step.moveStart) / (step.actionStart - step.moveStart));
      const to = pointOnTarget(target, 0);
      return {
        x: from.x + (to.x - from.x) * amount,
        y: from.y + (to.y - from.y) * amount,
        active: null,
      };
    }
    if (time < step.end) {
      return { ...pointOnTarget(target, progress(step, time)), active: step };
    }
    from = pointOnTarget(target, 1);
  }

  return { ...from, active: null };
}

export function easeInOut(value: number) {
  const x = clamp(value);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}
