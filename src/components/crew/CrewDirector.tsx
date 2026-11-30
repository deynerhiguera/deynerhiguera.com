"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";

import { timing } from "./config";
import type { CrewStageProps } from "./CrewStage";
import { skipStorageKey } from "./initScript";
import { measureTargets, type MeasuredTarget } from "./measure";

type Job = {
  id: number;
  section: HTMLElement;
  targets: MeasuredTarget[];
  size: { width: number; height: number };
  budget: number;
  Stage: ComponentType<CrewStageProps>;
};

function revealSection(section: ParentNode) {
  for (const element of section.querySelectorAll<HTMLElement>("[data-build]")) {
    element.dataset.built = "";
    element.style.clipPath = "";
  }
}

function firstScreenBudget() {
  const left = timing.firstScreenDeadline - performance.now();
  return Math.min(timing.firstScreenMaxBudget, Math.max(timing.firstScreenMinBudget, left));
}

/**
 * Builds each `data-crew-section` once, when it scrolls into view. One crew
 * serves the whole page: moving on to a new section completes the previous one.
 */
export function CrewDirector({ skipLabel }: { skipLabel: string }) {
  const [job, setJob] = useState<Job | null>(null);
  const current = useRef<HTMLElement | null>(null);
  const stop = useRef<() => void>(() => {});

  const finish = useCallback(() => {
    if (current.current) revealSection(current.current);
    current.current = null;
    setJob(null);
  }, []);

  const skip = useCallback(() => {
    try {
      sessionStorage.setItem(skipStorageKey, "skipped");
    } catch {
      // Storage can be blocked; the skip then lasts until the next load.
    }
    stop.current();
    delete document.documentElement.dataset.crew;
    finish();
  }, [finish]);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.crew !== "on") return;
    root.dataset.crewReady = "true";

    let cancelled = false;
    let jobs = 0;
    const stageModule = import("./CrewStage");
    const fontsReady = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, timing.fontWait)),
    ]);

    async function start(section: HTMLElement) {
      if (current.current) revealSection(current.current);
      current.current = section;
      setJob(null);
      const id = ++jobs;

      try {
        const [{ default: Stage }] = await Promise.all([stageModule, fontsReady]);
        if (cancelled || current.current !== section) return;

        const targets = measureTargets(section);
        if (targets.length === 0) return finish();

        const { width, height } = section.getBoundingClientRect();
        const budget = id === 1 ? firstScreenBudget() : timing.sectionBudget;
        setJob({ id, section, targets, size: { width, height }, budget, Stage });
      } catch {
        // The animation code failed to load: show the content.
        finish();
      }
    }

    // The huge top margin also reports sections that were jumped over.
    const observer = new IntersectionObserver(
      (entries) => {
        const arrived = entries.filter((entry) => entry.isIntersecting);
        arrived.forEach((entry) => observer.unobserve(entry.target));

        const visible = arrived.filter((entry) => entry.boundingClientRect.bottom > 0);
        const next = visible.at(-1)?.target as HTMLElement | undefined;
        for (const entry of arrived) {
          if (entry.target !== next) revealSection(entry.target);
        }
        if (next) void start(next);
      },
      { rootMargin: "100000px 0px -20% 0px" },
    );

    document
      .querySelectorAll<HTMLElement>("[data-crew-section]")
      .forEach((section) => observer.observe(section));

    // Measurements go stale when the layout width changes.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        finish();
      }
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      if (motionQuery.matches) skip();
    };

    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);
    stop.current = () => {
      cancelled = true;
      observer.disconnect();
    };

    return () => {
      stop.current();
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [finish, skip]);

  useEffect(() => {
    if (!job) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    // Nobody is watching a section that left the screen.
    const offscreen = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) finish();
    });

    window.addEventListener("keydown", onKeyDown);
    offscreen.observe(job.section);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      offscreen.disconnect();
    };
  }, [job, skip, finish]);

  if (!job) return null;

  return (
    <>
      <button
        type="button"
        onClick={skip}
        className="fixed bottom-4 left-4 z-50 min-h-11 cursor-pointer border-2 border-fg bg-bg px-4 text-sm font-bold uppercase hover:bg-fg hover:text-bg"
      >
        {skipLabel}
      </button>
      {createPortal(
        <job.Stage
          key={job.id}
          targets={job.targets}
          size={job.size}
          budget={job.budget}
          onDone={finish}
        />,
        job.section,
      )}
    </>
  );
}
