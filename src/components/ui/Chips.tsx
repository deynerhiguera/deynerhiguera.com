export function Chips({ items, label }: { items: readonly string[]; label?: string }) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-fg px-2.5 py-1 text-xs font-semibold">
          {item}
        </li>
      ))}
    </ul>
  );
}
