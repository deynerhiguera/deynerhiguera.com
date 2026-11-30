"use client";

import { usePathname } from "next/navigation";

import { localeHref, pathWithoutLocale, type Locale } from "@/i18n/config";

type LocaleSwitchProps = { target: Locale; label: string; description: string };

/** Links to the current page in the other language. */
export function LocaleSwitch({ target, label, description }: LocaleSwitchProps) {
  const pathname = usePathname();

  return (
    // A full page load keeps <html lang> and the theme script in sync.
    <a
      href={localeHref(target, pathWithoutLocale(pathname))}
      hrefLang={target}
      lang={target}
      title={description}
      className="flex size-11 items-center justify-center text-sm font-bold hover:text-accent-text"
    >
      {label}
      <span className="sr-only">: {description}</span>
    </a>
  );
}
