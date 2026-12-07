import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { Roll } from "@/components/ui/Roll";
import { cvDownloadHref } from "@/content/cv";
import { profile } from "@/content/profile";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Command } from "@/lib/commands";
import { sectionIds } from "@/lib/site";

import { CommandPalette } from "./CommandPalette";
import { LocaleSwitch } from "./LocaleSwitch";
import { SiteMenu } from "./SiteMenu";

export function SiteHeader({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const otherLocale: Locale = locale === "en" ? "es" : "en";
  const home = localeHref(locale);
  const { palette, contact, a11y } = dictionary;

  const commands: Command[] = [
    ...sectionIds.map((id) => ({
      id,
      label: `${palette.goTo} ${dictionary.sections[id]}`,
      type: "link" as const,
      href: `${home}#${id}`,
    })),
    {
      id: "cv",
      label: palette.downloadCv,
      type: "download",
      href: cvDownloadHref(locale),
    },
    { id: "email", label: palette.copyEmail, type: "copy-email" },
  ];

  return (
    <>
      <header className="frame absolute inset-x-0 top-0 z-20 pt-7 text-white print:hidden">
        <div className="flex items-center gap-8 xl:pe-44">
          <a
            href={`${home}#top`}
            data-motion-pointer="magnet"
            className="text-xl font-extrabold uppercase md:text-2xl lg:text-3xl"
          >
            <span className="motion-magnet inline-block">
              <span aria-hidden="true" className="text-accent">
                &lt;{" "}
              </span>
              Deyner
              <span aria-hidden="true" className="text-accent">
                {" "}
                /&gt;
              </span>
            </span>
          </a>

          <nav
            aria-label={a11y.mainNavigation}
            className="nav-group ms-auto hidden items-center gap-1.5 xl:flex"
          >
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`${home}#${id}`}
                className="nav-link relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[17px] font-bold text-fg/95 transition-colors duration-200 hover:text-white"
              >
                <Roll>{dictionary.nav[id]}</Roll>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="fixed end-5 top-5 z-[7100] flex items-center gap-3 md:end-[3%] xl:end-12 print:hidden">
        <LocaleSwitch
          target={otherLocale}
          label={dictionary.localeSwitch.label}
          description={dictionary.localeSwitch.description}
        />
        <SiteMenu
          links={sectionIds.map((id) => ({
            id,
            label: dictionary.nav[id],
            href: `${home}#${id}`,
          }))}
          labels={{
            open: a11y.openMenu,
            close: a11y.closeMenu,
            navigation: a11y.mainNavigation,
          }}
          footer={
            <>
              <a
                href={profile.github}
                rel="me noopener"
                aria-label="GitHub"
                className="grid size-12 place-items-center rounded-full border border-line hover:border-accent-2 hover:text-accent-soft"
              >
                <GitHubIcon />
              </a>
              <a
                href={profile.linkedin}
                rel="me noopener"
                aria-label="LinkedIn"
                className="grid size-12 place-items-center rounded-full border border-line hover:border-accent-2 hover:text-accent-soft"
              >
                <LinkedInIcon />
              </a>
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
            </>
          }
        />
      </div>
    </>
  );
}
