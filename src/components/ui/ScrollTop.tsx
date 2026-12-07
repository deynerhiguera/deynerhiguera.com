"use client";

import { useEffect, useState } from "react";

import { ArrowUpIcon } from "./Icons";

/** Round button that appears after scrolling down. */
export function ScrollTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(scrollY > 600);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#top"
      aria-label={label}
      title={label}
      className={`fixed end-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-accent text-white shadow-[0_8px_24px_rgb(133_76_230/0.45)] transition-[opacity,scale,translate,visibility] duration-200 hover:bg-accent-2 lg:end-8 lg:bottom-8 print:hidden ${
        visible ? "visible scale-100 opacity-100" : "invisible translate-x-5 scale-80 opacity-0"
      }`}
    >
      <ArrowUpIcon />
    </a>
  );
}
