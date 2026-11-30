import { cacheLife } from "next/cache";

import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter({ dictionary }: { dictionary: Dictionary }) {
  const year = await currentYear();
  const { footer } = dictionary;

  return (
    <footer className="rule-top print:hidden">
      <div className="frame flex flex-col gap-4 py-10 pb-28">
        <p lang="en" className="text-2xl display">
          {dictionary.intro.tagline}
        </p>
        <p className="text-sm text-muted">
          © {year} {site.name} · {footer.builtWith}
        </p>
        <p className="text-sm text-muted">
          {footer.credits}: {footer.structure}{" "}
          <a href="https://github.com/RyHarJr/portofoliov2" rel="noopener" className="underline">
            RyHarJr/portofoliov2 (MIT)
          </a>
          . {footer.cursors}{" "}
          <a href="https://uxpilot.ai/labs/cursor-animation" rel="noopener" className="underline">
            UX Pilot Labs
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
