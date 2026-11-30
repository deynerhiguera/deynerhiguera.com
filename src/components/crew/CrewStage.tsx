"use client";

import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import { compactBreakpoint, compactCrewSize, crew, timing } from "./config";
import { CrewCursor } from "./CrewCursor";
import { CrewSelection } from "./CrewSelection";
import type { MeasuredTarget } from "./measure";
import { easeInOut, planBuild, progress } from "./plan";
import { typedState } from "./typing";

export type CrewStageProps = {
  targets: MeasuredTarget[];
  size: { width: number; height: number };
  budget: number;
  onDone: () => void;
};

/** Cursors start just inside different edges of the section. */
const spawnPoints = [
  [0.04, 0.85],
  [0.9, 0.12],
  [0.82, 0.88],
  [0.4, 0.95],
  [0.6, 0.04],
] as const;

function reveal(target: MeasuredTarget, amount: number) {
  const { element } = target;

  if (amount >= 1) {
    element.dataset.built = "";
    element.style.clipPath = "";
  } else if (target.kind === "text") {
    const count = Math.round(amount * target.chars.length);
    const bleed = target.height * 0.3;
    element.style.clipPath = typedState(target.chars, count, target, bleed).clipPath;
  } else {
    const hidden = (1 - easeInOut(amount)) * 100;
    element.style.clipPath = `inset(0% ${hidden}% ${hidden}% 0%)`;
  }
}

export default function CrewStage({ targets, size, budget, onDone }: CrewStageProps) {
  const [crewSize] = useState(() =>
    window.innerWidth < compactBreakpoint ? compactCrewSize : crew.length,
  );
  const plan = useMemo(
    () => planBuild(targets, crewSize, budget - timing.exit),
    [targets, crewSize, budget],
  );
  const time = useMotionValue(0);

  useMotionValueEvent(time, "change", (now) => {
    for (const step of plan.steps) {
      const target = targets[step.target]!;
      if (!("built" in target.element.dataset)) reveal(target, progress(step, now));
    }
  });

  useEffect(() => {
    const end = plan.duration + timing.exit;
    const controls = animate(time, end, {
      duration: end / 1000,
      ease: "linear",
      onComplete: onDone,
    });
    // Frames stop in background tabs; content must still appear.
    const failsafe = window.setTimeout(onDone, end + 600);

    return () => {
      controls.stop();
      window.clearTimeout(failsafe);
    };
  }, [plan, time, onDone]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {plan.steps.map((step) => (
        <CrewSelection
          key={step.target}
          step={step}
          target={targets[step.target]!}
          color={crew[step.cursor]!.color}
          time={time}
        />
      ))}
      {crew.slice(0, crewSize).map((member, index) => {
        const [fx, fy] = spawnPoints[index]!;
        return (
          <CrewCursor
            key={member.id}
            member={member}
            index={index}
            plan={plan}
            targets={targets}
            spawn={{ x: size.width * fx, y: size.height * fy }}
            time={time}
          />
        );
      })}
    </div>
  );
}
