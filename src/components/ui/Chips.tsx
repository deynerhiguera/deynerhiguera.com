export function Chips({ items, label }: { items: readonly string[]; label?: string }) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs font-semibold text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
