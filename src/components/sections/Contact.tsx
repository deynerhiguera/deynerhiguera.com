import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries/en";

const link =
  "flex min-h-12 items-center border-2 border-fg px-6 text-sm font-bold uppercase hover:bg-fg hover:text-bg";

export function Contact({ labels }: { labels: Dictionary["contact"] }) {
  return (
    <>
      <p data-build="box" className="max-w-2xl text-2xl leading-snug">
        {labels.lead}
      </p>
      <div data-build="box" className="mt-8 w-fit">
        <CopyEmailButton
          labels={{
            copyEmail: labels.copyEmail,
            copied: labels.copied,
            copyFailed: labels.copyFailed,
          }}
        />
      </div>
      <ul className="mt-6 flex flex-wrap gap-3">
        <li data-build="box">
          <a href={profile.linkedin} rel="me noopener" className={link}>
            {labels.linkedin}
          </a>
        </li>
        <li data-build="box">
          <a href={profile.github} rel="me noopener" className={link}>
            {labels.github}
          </a>
        </li>
      </ul>
    </>
  );
}
