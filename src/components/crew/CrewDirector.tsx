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

function isOnScreen(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

/** The visitor has mostly scrolled past this section. */
function isMostlyPassed(element: HTMLElement) {
  return element.getBoundingClientRect().bottom < window.innerHeight * 0.4;
}

/**
 * Builds each `data-crew-section` once, when it scrolls into view. One crew
 * serves the whole page, so sections wait in a queue. A section that leaves the
 * screen, or is mostly passed while another waits, is completed at once.
 */
export function CrewDirector({ skipLabel }: { skipLabel: string }) {
  const [job, setJob] = useState<Job | null>(null);
  const finishRef = useRef<() => void>(() => {});
  const skipRef = useRef<() => void>(() => {});
  const finish = useCallback(() => finishRef.current(), []);
  const skip = useCallback(() => skipRef.current(), []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.crew !== "on") return;
    root.dataset.crewReady = "true";

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-crew-section]"));
    const queue: HTMLElement[] = [];
    let current: HTMLElement | null = null;
    let cancelled = false;
    let jobs = 0;
    const stageModule = import("./CrewStage");
    const fontsReady = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, timing.fontWait)),
    ]);

    async function start(section: HTMLElement) {
      current = section;
      const id = ++jobs;

      try {
        const [{ default: Stage }] = await Promise.all([stageModule, fontsReady]);
        if (cancelled || current !== section) return;

        const targets = measureTargets(section);
        if (targets.length === 0) return finishRef.current();

        const { width, height } = section.getBoundingClientRect();
        const budget = id === 1 ? firstScreenBudget() : timing.sectionBudget;
        setJob({ id, section, targets, size: { width, height }, budget, Stage });
      } catch {
        // The animation code failed to load: show the content.
        finishRef.current();
      }
    }

    function advance() {
      while (!current) {
        const next = queue.shift();
        if (!next) return;
        const outdated = queue.length > 0 && isMostlyPassed(next);
        if (isOnScreen(next) && !outdated) void start(next);
        else revealSection(next);
      }
    }

    finishRef.current = () => {
      if (current) revealSection(current);
      current = null;
      setJob(null);
      advance();
    };

    // Keeps the crew where the visitor is looking.
    const follow = () => {
      if (!current) return;
      if (!isOnScreen(current) || (queue.length > 0 && isMostlyPassed(current))) {
        finishRef.current();
      }
    };

    // The huge top margin also reports sections that were jumped over.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          queue.push(entry.target as HTMLElement);
        }
        follow();
        advance();
      },
      { rootMargin: "100000px 0px -20% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    // Measurements go stale when the layout width changes.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        finishRef.current();
      }
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      if (motionQuery.matches) skipRef.current();
    };
    const stop = () => {
      cancelled = true;
      observer.disconnect();
      queue.length = 0;
    };

    skipRef.current = () => {
      try {
        sessionStorage.setItem(skipStorageKey, "skipped");
      } catch {
        // Storage can be blocked; the skip then lasts until the next load.
      }
      stop();
      delete root.dataset.crew;
      sections.forEach(revealSection);
      current = null;
      setJob(null);
    };

    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!job) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [job, skip]);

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
