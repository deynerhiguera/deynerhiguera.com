import { existsSync } from "node:fs";
import { join } from "node:path";

import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/Icons";
import { SpaceButtonInner } from "@/components/ui/SpaceButton";
import { cvDownloadHref } from "@/content/cv";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

import { HeroArt } from "./HeroArt";
import { HeroSignature } from "./HeroSignature";

// A photo or render at public/hero.webp replaces the drawn artwork.
const heroImage = existsSync(join(process.cwd(), "public", "hero.webp"))
  ? "/hero.webp"
  : null;

const dockLink =
  "grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-accent";

export function Hero({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const { intro, contact } = dictionary;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-motion-loop
      className="relative box-border min-h-svh bg-bg px-[5vw] pt-22 pb-20 md:px-[7vw] wide:h-svh wide:py-[12vh]"
    >
      <div
        data-motion-scroll="hero"
        className="relative min-h-[calc(100svh-10.5rem)] wide:h-full wide:min-h-0"
      >
        {/* Media panel behind the content; on wide screens it leaves room for the side column. */}
        <div
          aria-hidden="true"
          className="hero-media-in absolute inset-0 overflow-hidden rounded-[1.5vh] opacity-70 wide:right-[19.25%] wide:left-[4.75%]"
        >
          <div className="hero-media absolute inset-[-12%_0]">
            {heroImage ? (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImage})` }}
              />
            ) : (
              <HeroArt />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/70" />
        </div>

        {/*
          Small screens: one centered column (name, role, buttons, profiles, stats, scroll).
          Wide screens: signature, profiles and stats on the left; name, role and buttons on the right.
          Both column wrappers are display: contents below the wide breakpoint (1251px), so `order` sorts their children.
        */}
        <div className="relative z-[2] flex min-h-[calc(100svh-10.5rem)] flex-col items-center justify-center py-6 text-center wide:h-full wide:min-h-0 wide:w-[95%] wide:flex-row wide:items-stretch wide:justify-start wide:py-0 wide:text-start">
          <div className="contents wide:flex wide:w-[29.13%] wide:shrink-0 wide:flex-col wide:items-center wide:justify-center">
            <HeroSignature className="hidden w-[55vh] max-w-none -ms-[6vh] -rotate-6 text-white wide:block" />

            <ul
              aria-label={intro.profiles}
              data-motion-pointer="dock"
              className="hero-details-in order-4 mt-8 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-md wide:order-none wide:-ms-[2vh] wide:h-16 wide:gap-4 wide:px-4 wide:py-0 wide:[&_a,&_button]:size-10"
            >
              <li>
                <a
                  href={profile.github}
                  rel="me noopener"
                  aria-label="GitHub"
                  className={dockLink}
                >
                  <GitHubIcon />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  rel="me noopener"
                  aria-label="LinkedIn"
                  className={dockLink}
                >
                  <LinkedInIcon />
                </a>
              </li>
              <li>
                <CopyEmailButton
                  labels={{
                    copyEmail: contact.copyEmail,
                    copied: contact.copied,
                    copyFailed: contact.copyFailed,
                  }}
                  className={`${dockLink} cursor-pointer`}
                  icon={<MailIcon />}
                />
              </li>
            </ul>

            <ul
              aria-label={intro.statsLabel}
              className="hero-details-in order-5 mt-10 flex divide-x divide-white/15 wide:order-none wide:mt-8 wide:-ms-[2vh] wide:grid wide:w-72 wide:grid-cols-[repeat(3,minmax(0,1fr))] wide:p-3"
            >
              {intro.stats.map((stat) => (
                <li
                  key={stat.label}
                  className="flex flex-col items-center px-4 text-center md:px-8 wide:gap-1.5 wide:px-1.5 wide:py-2"
                >
                  <strong className="text-4xl font-extrabold md:text-5xl wide:text-3xl">
                    {stat.value}
                  </strong>
                  <span className="mt-1 max-w-32 text-[0.7rem] font-semibold tracking-[0.12em] text-white/70 uppercase wide:mt-0 wide:max-w-none wide:text-[0.5625rem] wide:leading-tight wide:tracking-[0.08em] wide:text-white/55">
                    {stat.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contents wide:relative wide:ms-[24.9%] wide:flex wide:flex-col wide:items-start wide:justify-center">
            <h1
              id="hero-title"
              className="order-1 text-[clamp(2.85rem,16vw,4.75rem)] md:text-[clamp(4.25rem,11.5vw,min(19vh,9.5rem))] leading-[0.8] font-normal text-white uppercase [text-shadow:0_5px_10px_rgb(0_0_0/0.3)] wide:order-none"
            >
              <span className="hero-title-line block overflow-hidden pb-[0.06em]">
                <span>Deyner</span>
              </span>{" "}
              <span className="hero-title-line block overflow-hidden pb-[0.06em]">
                <span>Higuera</span>
              </span>
            </h1>

            <p className="hero-details-in order-2 mt-8 text-[clamp(1.25rem,2.5vw,1.75rem)] leading-normal tracking-wide text-white wide:order-none wide:mt-[8vh]">
              {intro.role}
            </p>

            <div className="hero-details-in order-3 mt-8 flex flex-wrap items-center justify-center gap-4 wide:order-none wide:mt-10 wide:-mb-[2vh] wide:justify-start">
              <a href="#contact" className="cta-space-btn">
                {intro.contact} <ArrowRightIcon />
              </a>
              <a href={cvDownloadHref(locale)} download className="space-btn">
                <SpaceButtonInner>{intro.downloadCv}</SpaceButtonInner>
              </a>
            </div>

            <a
              href="#services"
              className="hero-details-in order-6 mt-10 flex flex-col items-center gap-2 text-xs tracking-[0.3em] text-white/70 uppercase wide:absolute wide:bottom-0 wide:left-0 wide:order-none wide:mt-0 wide:flex-row wide:gap-3"
            >
              <span aria-hidden="true" className="block size-6 shrink-0 overflow-hidden">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="scroll-arrow size-6"
                >
                  <path d="M12 3v18M5 14l7 7 7-7" />
                </svg>
              </span>
              {intro.scroll}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
