"use client";

import { useEffect, useId, useState } from "react";

import { Roll } from "@/components/ui/Roll";

type MenuLink = { id: string; label: string; href: string };

type SiteMenuProps = {
  links: MenuLink[];
  labels: { open: string; close: string; navigation: string };
  footer: React.ReactNode;
};

/** Round menu button and the full-screen menu it slides down. */
export function SiteMenu({ links, labels, footer }: SiteMenuProps) {
  const [open, setOpen] = useState(false);
  // On wide screens the button shows only once the page has scrolled.
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const update = () => setScrolled(scrollY > 0);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div
        data-motion-pointer="magnet"
        className={`relative z-[7100] ${scrolled || open ? "" : "xl:hidden"}`}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? labels.close : labels.open}
          onClick={() => setOpen((value) => !value)}
          className="motion-magnet grid size-12 cursor-pointer appearance-none place-items-center rounded-full border border-accent-2/70 bg-[#140d24]/90 text-white shadow-[0_8px_24px_rgba(133,76,230,0.28)] backdrop-blur-md transition-[background-color,border-color,box-shadow,transform] duration-200 hover:border-accent-soft hover:bg-accent hover:shadow-[0_10px_28px_rgba(133,76,230,0.52)] active:scale-95 aria-expanded:border-accent-soft aria-expanded:bg-accent aria-expanded:shadow-[0_0_24px_rgba(133,76,230,0.55)] lg:size-14"
        >
          <span aria-hidden="true" className="menu-icon block" />
        </button>
      </div>

      <nav
        id={menuId}
        aria-label={labels.navigation}
        data-open={open ? "" : undefined}
        className="site-menu fixed inset-0 z-[6000] isolate overflow-y-auto"
        inert={!open}
      >
        <div className="frame flex min-h-full flex-col justify-between pt-32 pb-10">
          <ul className="nav-group flex flex-col gap-1">
            {links.map((link, position) => (
              <li
                key={link.id}
                style={
                  {
                    "--motion-delay": `${0.12 + position * 0.05}s`,
                  } as React.CSSProperties
                }
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="nav-link flex w-fit items-baseline gap-4 py-1 text-[length:var(--heading-1-alt)] leading-none font-extrabold uppercase"
                >
                  <span
                    aria-hidden="true"
                    className="text-base font-semibold text-accent-2"
                  >
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <Roll>{link.label}</Roll>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            {footer}
          </div>
        </div>
      </nav>
    </>
  );
}
