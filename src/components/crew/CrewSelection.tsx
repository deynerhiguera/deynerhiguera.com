import { motion, useTransform, type MotionValue } from "framer-motion";

import { easeInOut, progress, type BuildTarget, type Step } from "./plan";

type CrewSelectionProps = {
  step: Step;
  target: BuildTarget;
  color: string;
  time: MotionValue<number>;
};

const handles = ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"];

/** Design-tool selection frame: dragged out for boxes, fixed around text. */
export function CrewSelection({ step, target, color, time }: CrewSelectionProps) {
  const isText = target.kind === "text";
  const grow = (now: number) => (isText ? 1 : easeInOut(progress(step, now)));

  const width = useTransform(time, (now) => target.width * grow(now));
  const height = useTransform(time, (now) => target.height * grow(now));
  const opacity = useTransform(time, (now) => (now >= step.actionStart && now < step.end ? 1 : 0));
  const label = useTransform(
    time,
    (now) =>
      `${Math.round(target.width * grow(now))} × ${Math.round(target.height * grow(now))}`,
  );

  return (
    <motion.div
      className="absolute border"
      style={{ left: target.x, top: target.y, width, height, opacity, borderColor: color }}
    >
      {handles.map((position) => (
        <span
          key={position}
          className={`absolute size-2 border bg-white ${position}`}
          style={{ borderColor: color }}
        />
      ))}
      <span
        className="absolute top-full left-1/2 mt-1 -translate-x-1/2 px-1.5 text-[0.65rem] leading-4 font-semibold whitespace-nowrap text-white tabular-nums"
        style={{ backgroundColor: color }}
      >
        <motion.span>{label}</motion.span>
      </span>
    </motion.div>
  );
}
