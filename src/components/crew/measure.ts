import { crew } from "./config";
import type { BuildKind, BuildTarget } from "./plan";
import type { CharBox } from "./typing";

export type MeasuredTarget = BuildTarget & { element: HTMLElement };

const kinds: readonly string[] = ["text", "box", "image"] satisfies BuildKind[];

export function measureTargets(section: HTMLElement): MeasuredTarget[] {
  const origin = section.getBoundingClientRect();

  return Array.from(section.querySelectorAll<HTMLElement>("[data-build]")).flatMap((element) => {
    const kind = element.dataset.build;
    const rect = element.getBoundingClientRect();
    // Elements hidden at this screen size have nothing to build.
    if (!kind || !kinds.includes(kind) || rect.width === 0 || rect.height === 0) return [];

    const preferred = crew.findIndex((member) => member.id === element.dataset.buildBy);

    return [
      {
        element,
        kind: kind as BuildKind,
        x: rect.left - origin.left,
        y: rect.top - origin.top,
        width: rect.width,
        height: rect.height,
        chars: kind === "text" ? measureChars(element, rect) : [],
        preferredCursor: preferred === -1 ? undefined : preferred,
      },
    ];
  });
}

function measureChars(element: HTMLElement, origin: DOMRect): CharBox[] {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const chars: CharBox[] = [];

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    let offset = 0;
    for (const char of node.textContent ?? "") {
      range.setStart(node, offset);
      offset += char.length;
      range.setEnd(node, offset);

      const rect = range.getClientRects()[0];
      if (!rect || rect.width === 0) continue;
      chars.push({
        left: rect.left - origin.left,
        right: rect.right - origin.left,
        top: rect.top - origin.top,
        bottom: rect.bottom - origin.top,
      });
    }
  }

  return chars;
}
