export type CursorId = "deyner" | "claude" | "nestjs" | "react" | "oracle";

export type CrewMember = { id: CursorId; name: string; color: string };

/** Brand accent for the owner, neutral tones for the rest of the crew. */
export const crew: readonly CrewMember[] = [
  { id: "deyner", name: "Deyner", color: "#1f3fb5" },
  { id: "claude", name: "Claude", color: "#57534e" },
  { id: "react", name: "React", color: "#475569" },
  { id: "nestjs", name: "NestJS", color: "#3f3f46" },
  { id: "oracle", name: "Oracle", color: "#6b6b6b" },
];

/** Narrow screens get a smaller crew so the page stays legible. */
export const compactCrewSize = 3;
export const compactBreakpoint = 640;

export const timing = {
  /** The first screen must be complete this long after navigation starts. */
  firstScreenDeadline: 3800,
  firstScreenMaxBudget: 3200,
  firstScreenMinBudget: 1500,
  sectionBudget: 2200,
  /** Cursors linger briefly before leaving. */
  exit: 250,
  /** Longest wait for web fonts before measuring text. */
  fontWait: 600,
} as const;
