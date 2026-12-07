"use client";

import { usePathname } from "next/navigation";

import { localeHref, pathWithoutLocale, type Locale } from "@/i18n/config";

type LocaleSwitchProps = { target: Locale; label: string; description: string };

/** Links to the current page in the other language. */
export function LocaleSwitch({ target, label, description }: LocaleSwitchProps) {
  const pathname = usePathname();

  return (
    // A full page load keeps <html lang> in sync.
    <a
      href={localeHref(target, pathWithoutLocale(pathname))}
      hrefLang={target}
      lang={target}
      title={description}
      className="relative z-[7100] inline-flex items-center rounded-full border border-accent-3 bg-bg px-4 py-2 text-sm font-bold text-white shadow-lg hover:bg-surface"
    >
      {label}
      <span className="sr-only">: {description}</span>
    </a>
  );
}
