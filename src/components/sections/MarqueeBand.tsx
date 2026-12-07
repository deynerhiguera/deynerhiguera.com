/** Endless strip between the services and the career. Decorative. */
export function MarqueeBand({ word }: { word: string }) {
  const items = Array.from({ length: 8 }, () => word);

  return (
    <section aria-hidden="true" data-motion-loop className="overflow-hidden bg-bg py-16">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((item, position) => (
              <span
                key={`${copy}-${position}`}
                className="flex items-center text-[length:var(--heading-1-alt)] font-extrabold whitespace-nowrap uppercase"
              >
                {item}
                <span className="mx-[0.5em] text-[0.6em] text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
