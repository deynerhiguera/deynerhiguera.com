import { AsteriskIcon } from "@/components/ui/Icons";

/** "✱ CAREER & EXPERIENCE" style label with a spinning asterisk. */
export function SectionLabel({
  id,
  parts,
  size = "small",
}: {
  id: string;
  parts: readonly string[];
  size?: "small" | "large";
}) {
  const [first, ...rest] = parts;

  return (
    <h2
      id={id}
      data-motion-loop
      className={`flex items-center gap-4 leading-none uppercase ${size === "small" ? "text-xl" : "text-[length:var(--heading-3)] font-bold"}`}
    >
      <AsteriskIcon className={`motion-rotate shrink-0 text-white/80 ${size === "small" ? "size-7" : "size-8"}`} />
      <span>
        {first} <span className="text-accent">{rest.join(" ")}</span>
      </span>
    </h2>
  );
}
