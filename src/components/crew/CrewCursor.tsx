import { motion, useTransform, type MotionValue } from "framer-motion";

import type { CrewMember } from "./config";
import { sampleCursor, type BuildTarget, type Plan, type Point } from "./plan";

type CrewCursorProps = {
  member: CrewMember;
  index: number;
  plan: Plan;
  targets: readonly BuildTarget[];
  spawn: Point;
  time: MotionValue<number>;
};

export function CrewCursor({ member, index, plan, targets, spawn, time }: CrewCursorProps) {
  const sample = (now: number) => sampleCursor(plan, targets, index, spawn, now);
  const isTyping = (now: number) => {
    const { active } = sample(now);
    return active !== null && targets[active.target]?.kind === "text";
  };

  const x = useTransform(time, (now) => sample(now).x);
  const y = useTransform(time, (now) => sample(now).y);
  const opacity = useTransform(
    time,
    [0, 120, plan.duration, plan.duration + 200],
    [0, 1, 1, 0],
  );
  const arrow = useTransform(time, (now) => (isTyping(now) ? 0 : 1));
  const beam = useTransform(time, (now) => (isTyping(now) ? 1 : 0));

  return (
    <motion.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
      <motion.svg
        viewBox="0 0 20 20"
        className="absolute -top-0.5 -left-0.5 size-5"
        style={{ opacity: arrow }}
      >
        <path
          d="M2 2l6.2 15.5 2.4-6.9 6.9-2.4L2 2Z"
          fill={member.color}
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 12 24"
        className="absolute -top-3 -left-1.5 h-6 w-3"
        style={{ opacity: beam }}
      >
        <path
          d="M2 2h3l1 1 1-1h3M6 3v18M2 22h3l1-1 1 1h3"
          fill="none"
          stroke={member.color}
          strokeWidth="2"
        />
      </motion.svg>
      <span
        className="absolute top-4 left-3 border border-white px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-white"
        style={{ backgroundColor: member.color }}
      >
        {member.name}
      </span>
    </motion.div>
  );
}
