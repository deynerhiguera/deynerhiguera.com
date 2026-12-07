import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { SpaceButtonInner } from "@/components/ui/SpaceButton";
import { cvDownloadHref } from "@/content/cv";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

export function SiteFooter({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  // Pages are static, so this is the year of the latest deploy.
  const year = new Date().getFullYear();
  const { footer, contact } = dictionary;
  const [first, second] = footer.headline;

  return (
    <footer
      data-motion-loop
      className="relative flex w-full flex-col overflow-hidden border-t border-white/10 bg-bg-2 pt-16 pb-28 md:pt-20 md:pb-24 lg:pt-32 lg:pb-14 print:hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden opacity-[0.03] select-none"
      >
        <div className="relative whitespace-nowrap">
          <div className="footer-marquee text-[25vw] leading-none font-bold tracking-tighter uppercase">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} className="shrink-0 pe-16">
                {site.name} ·
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-[3%]">
        <div className="mb-8 flex flex-col items-center justify-between gap-12 border-b border-white/5 pb-14 md:mb-10 md:pb-16 lg:flex-row lg:items-end lg:gap-16 lg:pb-20">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:gap-8 lg:text-start">
            <p
              data-motion-reveal="rise"
              className="mb-2 text-4xl leading-[1.1] font-bold tracking-tight uppercase sm:text-5xl md:mb-3 md:text-6xl lg:mb-4 lg:text-[length:var(--heading-1)]"
            >
              {first} <br />
              <span className="text-accent">{second}</span>
            </p>
            <a href={cvDownloadHref(locale)} download className="space-btn mt-4 w-full max-w-[14rem] sm:w-auto">
              <SpaceButtonInner>{dictionary.intro.downloadCv}</SpaceButtonInner>
            </a>
          </div>

          <div className="flex flex-col items-center gap-8 text-center lg:items-end lg:gap-10 lg:text-end">
            <div className="flex flex-col items-center gap-3 lg:items-end">
              <p className="text-xs font-bold tracking-widest text-accent uppercase">{footer.socials}</p>
              <div className="flex items-center gap-6">
                <a
                  href={profile.github}
                  rel="me noopener"
                  aria-label="GitHub"
                  className="text-accent transition-all hover:scale-110 hover:text-white"
                >
                  <GitHubIcon className="size-6" />
                </a>
                <a
                  href={profile.linkedin}
                  rel="me noopener"
                  aria-label="LinkedIn"
                  className="text-accent transition-all hover:scale-110 hover:text-white"
                >
                  <LinkedInIcon className="size-6" />
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 lg:items-end [&>div]:justify-center lg:[&>div]:justify-end">
              <p className="text-xs font-bold tracking-widest text-accent uppercase">{footer.contact}</p>
              <CopyEmailButton
                labels={{ copyEmail: contact.copyEmail, copied: contact.copied, copyFailed: contact.copyFailed }}
                className="cursor-pointer text-lg font-medium transition-colors hover:text-muted lg:text-xl"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-accent lg:flex-row lg:text-start">
          <p>
            © {year} {site.name} | <span lang="en">{dictionary.intro.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
