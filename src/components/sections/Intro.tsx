import type { Dictionary } from "@/i18n/dictionaries/en";

export function Intro({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section aria-labelledby="intro-title" className="frame py-20 md:py-32">
      <p className="text-sm font-semibold tracking-widest text-accent-text uppercase">
        {dictionary.intro.role}
      </p>
      <h1 id="intro-title" className="mt-4 text-[clamp(3.5rem,14vw,11rem)] display">
        Deyner Higuera
      </h1>
      <p lang="en" className="mt-8 max-w-xl text-xl text-muted md:text-2xl">
        {dictionary.intro.tagline}
      </p>
    </section>
  );
}
