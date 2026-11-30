/** Position of one character, relative to the element that contains it. */
export type CharBox = { left: number; right: number; top: number; bottom: number };

type Line = { chars: CharBox[]; center: number };

export type Caret = { x: number; y: number; height: number };

/** Groups characters, given in reading order, into visual lines. */
export function groupLines(chars: readonly CharBox[]): Line[] {
  const lines: Line[] = [];

  for (const char of chars) {
    const center = (char.top + char.bottom) / 2;
    const line = lines.at(-1);
    if (line && Math.abs(center - line.center) < (char.bottom - char.top) / 2) {
      line.chars.push(char);
    } else {
      lines.push({ chars: [char], center });
    }
  }

  return lines;
}

/**
 * Clip path and caret for the first `count` characters. The text itself is never
 * modified, so screen readers and crawlers always get the complete string.
 */
export function typedState(
  chars: readonly CharBox[],
  count: number,
  size: { width: number; height: number },
  bleed: number,
): { clipPath: string; caret: Caret } {
  const lines = groupLines(chars);
  const first = chars[0];

  if (!first || count <= 0) {
    return {
      clipPath: "inset(0px 100% 100% 0px)",
      caret: first
        ? { x: first.left, y: first.top, height: first.bottom - first.top }
        : { x: 0, y: 0, height: size.height },
    };
  }

  let remaining = Math.min(count, chars.length);
  let index = 0;
  while (index < lines.length - 1 && remaining > lines[index]!.chars.length) {
    remaining -= lines[index]!.chars.length;
    index += 1;
  }

  const line = lines[index]!;
  const last = line.chars[remaining - 1]!;
  const previous = lines[index - 1];
  const next = lines[index + 1];

  // Tight line heights make glyph boxes overlap, so lines split halfway.
  const top = previous ? (previous.center + line.center) / 2 : -bleed;
  const bottom = next ? (line.center + next.center) / 2 : size.height + bleed;

  const points: [number, number][] = previous
    ? [
        [-bleed, -bleed],
        [size.width + bleed, -bleed],
        [size.width + bleed, top],
        [last.right, top],
        [last.right, bottom],
        [-bleed, bottom],
      ]
    : [
        [-bleed, top],
        [last.right, top],
        [last.right, bottom],
        [-bleed, bottom],
      ];

  return {
    clipPath: `polygon(${points.map(([x, y]) => `${round(x)}px ${round(y)}px`).join(", ")})`,
    caret: { x: last.right, y: last.top, height: last.bottom - last.top },
  };
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}
