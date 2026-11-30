import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cvDownloadHref } from "@/content/cv";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Command } from "@/lib/commands";
import { sectionIds, site } from "@/lib/site";

import { CommandPalette } from "./CommandPalette";
import { LocaleSwitch } from "./LocaleSwitch";

export function SiteHeader({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const otherLocale: Locale = locale === "en" ? "es" : "en";
  const home = localeHref(locale);
  const { palette, contact } = dictionary;

  const commands: Command[] = [
    ...sectionIds.map((id) => ({
      id,
      label: `${palette.goTo} ${dictionary.sections[id]}`,
      type: "link" as const,
      href: `${home}#${id}`,
    })),
    { id: "cv", label: palette.downloadCv, type: "download", href: cvDownloadHref(locale) },
    { id: "email", label: palette.copyEmail, type: "copy-email" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-bg rule-bottom print:hidden">
      <div className="frame flex flex-wrap items-center gap-x-8">
        <a href={home} className="flex min-h-14 items-center text-xl display">
          {site.name}
        </a>

        <div className="ml-auto flex items-center gap-1 md:order-last">
          <CommandPalette
            commands={commands}
            labels={{
              open: palette.open,
              title: palette.title,
              placeholder: palette.placeholder,
              empty: palette.empty,
              close: palette.close,
              copied: contact.copied,
              copyFailed: contact.copyFailed,
            }}
          />
          <LocaleSwitch
            target={otherLocale}
            label={dictionary.localeSwitch.label}
            description={dictionary.localeSwitch.description}
          />
          <ThemeToggle label={dictionary.a11y.switchTheme} />
        </div>

        <nav
          aria-label={dictionary.a11y.mainNavigation}
          className="-mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 md:mx-0 md:ml-auto md:w-auto md:px-0"
        >
          <ul className="flex gap-6">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`${home}#${id}`}
                  className="flex min-h-11 items-center text-sm font-semibold whitespace-nowrap uppercase hover:text-accent-text"
                >
                  {dictionary.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
