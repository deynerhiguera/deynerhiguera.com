export type Command = { id: string; label: string } & (
  | { type: "link"; href: string }
  | { type: "download"; href: string }
  | { type: "copy-email" }
);

function fold(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

/** Every typed word must appear, ignoring case and accents. */
export function filterCommands(commands: readonly Command[], query: string): Command[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return commands.filter((command) => {
    const label = fold(command.label);
    return words.every((word) => label.includes(word));
  });
}
