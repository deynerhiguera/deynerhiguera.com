import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { sectionIds, site } from "@/lib/site";

export function SiteHeader({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const otherLocale: Locale = locale === "en" ? "es" : "en";

  return (
    <header className="sticky top-0 z-40 bg-bg rule-bottom">
      <div className="frame flex flex-wrap items-center gap-x-8">
        <a href={localeHref(locale)} className="flex min-h-14 items-center text-xl display">
          {site.name}
        </a>

        <div className="ml-auto flex items-center gap-1 md:order-last">
          {/* A full page load keeps <html lang> and the theme script in sync. */}
          <a
            href={localeHref(otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            title={dictionary.localeSwitch.description}
            className="flex size-11 items-center justify-center text-sm font-bold hover:text-accent-text"
          >
            {dictionary.localeSwitch.label}
            <span className="sr-only">: {dictionary.localeSwitch.description}</span>
          </a>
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
                  href={`#${id}`}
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
