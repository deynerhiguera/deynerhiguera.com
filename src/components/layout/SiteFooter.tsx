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

  return (
    <footer className="rule-top">
      <div className="frame flex flex-col gap-2 py-10 md:flex-row md:items-baseline md:justify-between">
        <p lang="en" className="text-2xl display">
          {dictionary.intro.tagline}
        </p>
        <p className="text-sm text-muted">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
