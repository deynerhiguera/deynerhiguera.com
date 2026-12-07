"use client";

import { useEffect } from "react";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/**
 * Drives every scroll and pointer effect on the page. Elements opt in with data
 * attributes, so the markup stays server rendered and readable without JavaScript.
 */
export function MotionRuntime() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Reveals: each element animates once, the first time it enters the viewport.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-motion-entered", "");
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-motion-reveal]").forEach((el) => reveal.observe(el));
    cleanups.push(() => reveal.disconnect());

    // Loops (marquees, spinning stars, glowing buttons) run only while visible.
    const loops = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-motion-playing", entry.isIntersecting);
    });
    document.querySelectorAll("[data-motion-loop]").forEach((el) => loops.observe(el));
    cleanups.push(() => loops.disconnect());

    document.querySelector(".site-particles")?.setAttribute("data-motion-playing", "");

    // Stacked sticky cards: measure the tallest card; the stack's CSS uses it to give every
    // card the same height and the same gap (see .service-stack in globals.css).
    const stacks = [...document.querySelectorAll<HTMLElement>("[data-motion-stack]")];
    if (stacks.length) {
      const equalize = () => {
        for (const stack of stacks) {
          stack.style.removeProperty("--stack-height");
          const cards = [...stack.querySelectorAll("[data-motion-stack-item]")];
          const tallest = Math.max(...cards.map((card) => card.getBoundingClientRect().height));
          stack.style.setProperty("--stack-height", `${Math.ceil(tallest)}px`);
          stack.setAttribute("data-stack-ready", "");
        }
      };
      equalize();
      document.fonts.ready.then(equalize);
      addEventListener("resize", equalize);
      cleanups.push(() => removeEventListener("resize", equalize));
    }

    if (reduced) return () => cleanups.forEach((fn) => fn());

    // Scroll-linked values, written as CSS variables once per frame.
    const hero = document.querySelector<HTMLElement>('[data-motion-scroll="hero"]');
    const timelines = [...document.querySelectorAll<HTMLElement>('[data-motion-scroll="timeline"]')];
    const about = document.querySelector<HTMLElement>('[data-motion-scroll="about"]');
    const portrait = document.querySelector<HTMLElement>('[data-motion-scroll="portrait"]');
    const counter = document.querySelector<HTMLElement>("[data-works-index]");
    const cards = [...document.querySelectorAll<HTMLElement>("[data-work-index]")];
    let current = 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = innerHeight;

      if (hero) hero.style.setProperty("--motion-drift", `${Math.min(scrollY, vh) * 0.244}px`);

      // The line reaches the top of the timeline when it is 72% down the viewport and
      // finishes a little after its bottom passes that point.
      for (const line of timelines) {
        const box = line.getBoundingClientRect();
        const progress = clamp((vh * 0.72 - box.top) / (box.height + vh * 0.16));
        line.style.setProperty("--motion-progress", progress.toFixed(4));
      }

      // About lifts and shrinks once its bottom passes 58% of the viewport.
      if (about) {
        const box = about.getBoundingClientRect();
        about.style.setProperty("--motion-exit", clamp((vh * 0.58 - box.bottom) / (vh * 0.65)).toFixed(4));
      }

      // The portrait opens (49% clipped top and bottom to none) as its top rises
      // from 90% to 43% of the viewport.
      if (portrait) {
        const box = portrait.getBoundingClientRect();
        portrait.style.setProperty("--portrait-inset", `${((1 - clamp((vh * 0.9 - box.top) / (vh * 0.47))) * 49).toFixed(2)}%`);
      }

      if (counter && cards.length > 0) {
        let active = 1;
        for (const card of cards) if (card.getBoundingClientRect().top < vh * 0.5) active = Number(card.dataset.workIndex);
        if (active !== current) {
          counter.style.setProperty("--counter-direction", active > current ? "1" : "-1");
          current = active;
          counter.textContent = `${String(active).padStart(2, "0")}.`;
          // Restart the roll animation for the new number.
          counter.classList.remove("works-index");
          void counter.offsetWidth;
          counter.classList.add("works-index");
        }
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    cleanups.push(() => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    });

    // Cursor and magnetic elements, for precise pointers only.
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const cursor = document.querySelector<HTMLElement>(".site-cursor");
      const magnets = [...document.querySelectorAll<HTMLElement>('[data-motion-pointer="magnet"]')];

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        if (cursor) {
          cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
          cursor.setAttribute("data-tracking", "");
        }
      };
      const onLeave = () => cursor?.removeAttribute("data-tracking");
      addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      });

      for (const magnet of magnets) {
        const move = (event: PointerEvent) => {
          const box = magnet.getBoundingClientRect();
          magnet.style.setProperty("--motion-x", `${(event.clientX - box.left - box.width / 2) * 0.3}px`);
          magnet.style.setProperty("--motion-y", `${(event.clientY - box.top - box.height / 2) * 0.3}px`);
          magnet.setAttribute("data-motion-pointed", "");
        };
        const leave = () => magnet.removeAttribute("data-motion-pointed");
        magnet.addEventListener("pointermove", move);
        magnet.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          magnet.removeEventListener("pointermove", move);
          magnet.removeEventListener("pointerleave", leave);
        });
      }
    }

    root.dataset.motionReady = "";
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}

/** Runs before paint: hides reveal targets only when JavaScript and motion are available. */
export const motionInitScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.motion=""}catch(e){}`;
