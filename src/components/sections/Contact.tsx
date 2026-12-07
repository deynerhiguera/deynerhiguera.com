import type { ReactNode } from "react";

import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "@/components/ui/Icons";
import { SpaceButtonInner } from "@/components/ui/SpaceButton";
import { cvDownloadHref } from "@/content/cv";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

import { SectionLabel } from "./SectionLabel";

type ContactProps = { locale: Locale; labels: Dictionary["contact"]; home: Dictionary["home"]["contact"] };

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Round icon, small label and value: the contact details beside the headline. */
function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="group flex min-w-0 items-center gap-4 md:gap-3 lg:gap-6">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-muted transition-all duration-300 group-hover:bg-muted group-hover:text-black lg:size-12">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="mb-0.5 text-xs font-bold tracking-widest text-accent uppercase lg:mb-1 lg:text-sm">{label}</p>
        <div className="text-sm font-medium lg:text-lg">{children}</div>
      </div>
    </div>
  );
}

/** A link styled like a form field, inside the card. */
function Field({ label, href, icon, children, download }: {
  label: string;
  href: string;
  icon: ReactNode;
  children: ReactNode;
  download?: boolean;
}) {
  return (
    <div className="space-y-3">
      <p className="block ps-2 text-sm font-medium tracking-wider text-muted uppercase lg:text-base">{label}</p>
      <div className="group relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-white/20 via-accent to-white/20 opacity-10 blur transition-opacity group-hover:opacity-30"
        />
        <a
          href={href}
          {...(download ? { download: true } : { rel: "me noopener" })}
          className="relative flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0a0817]/80 p-3.5 text-base transition-colors hover:border-accent lg:p-4 lg:text-lg"
        >
          <span className="flex min-w-0 items-center gap-3">
            {icon}
            <span className="truncate">{children}</span>
          </span>
          <span aria-hidden="true" className="text-muted">
            ↗
          </span>
        </a>
      </div>
    </div>
  );
}

export function Contact({ locale, labels, home }: ContactProps) {
  const [first, ...rest] = home.headline;
  const copyLabels = { copyEmail: labels.copyEmail, copied: labels.copied, copyFailed: labels.copyFailed };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="w-full bg-[#0a0817] px-[3%] py-12 md:py-16 lg:py-[120px]"
    >
      <div className="mb-6 md:mb-10 lg:mb-[8%]">
        <SectionLabel id="contact-title" parts={home.eyebrow} size="large" />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
        <div data-motion-reveal="start" className="flex flex-col">
          <p className="mb-5 text-4xl leading-[1.1] font-bold tracking-tighter uppercase md:mb-6 md:text-5xl lg:mb-8 lg:text-[length:var(--heading-1)]">
            {first} <br />
            <span className="text-accent">{rest.join(" ")}</span>
          </p>
          <p className="mb-7 max-w-md text-sm leading-relaxed text-muted md:mb-8 md:max-w-2xl md:text-base lg:mb-12 lg:max-w-md lg:text-xl">
            {home.lead}
          </p>

          <div className="mt-auto grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:flex lg:flex-col lg:gap-10">
            <Detail icon={<MailIcon className="size-5" />} label={labels.emailMe}>
              <CopyEmailButton
                labels={copyLabels}
                className="cursor-pointer text-start transition-colors hover:text-muted"
              />
            </Detail>
            <Detail icon={<LinkedInIcon className="size-5" />} label={labels.linkedin}>
              <a href={profile.linkedin} rel="me noopener" className="break-all transition-colors hover:text-muted md:break-words lg:break-normal">
                {bare(profile.linkedin)}
              </a>
            </Detail>
            <Detail icon={<MapPinIcon className="size-5" />} label={labels.location}>
              <p>{profile.location[locale]}</p>
            </Detail>
          </div>
        </div>

        <div data-motion-reveal="end" className="min-w-0 rounded-3xl sm:p-4 md:p-0 lg:p-6 xl:p-12">
          <div
            data-motion-loop
            className="relative mx-auto mt-2 w-full max-w-2xl rounded-[30px] bg-[conic-gradient(from_90deg_at_50%_50%,#321b51_0%,#4b3070_50%,#191924_100%)] p-0.5 shadow-[0_0_40px_rgba(133,76,230,0.2)] md:mt-0 lg:mt-6"
          >
            <div className="relative w-full space-y-6 rounded-[28px] bg-[#0a0817]/90 p-6 sm:p-8 md:p-10">
              <div className="border-b border-white/10 pb-5">
                <h3 className="text-xl font-bold sm:text-2xl">{home.card}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{home.cardLead}</p>
              </div>

              <Field label={labels.github} href={profile.github} icon={<GitHubIcon className="size-5 shrink-0" />}>
                {bare(profile.github)}
              </Field>
              <Field
                label={labels.resume}
                href={cvDownloadHref(locale)}
                download
                icon={<FileIcon className="size-5 shrink-0" />}
              >
                {labels.resumeFile}
              </Field>

              <div className="relative flex w-full justify-center pt-4 [&>div]:w-full [&>div]:flex-col">
                <CopyEmailButton labels={copyLabels} className="space-btn w-full">
                  <SpaceButtonInner>{labels.copyEmail}</SpaceButtonInner>
                </CopyEmailButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
