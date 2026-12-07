import type { ReactNode } from "react";

/** Glowing starry button. The stars and glow move on hover or while visible. */
export function SpaceButtonInner({ children }: { children: ReactNode }) {
  return (
    <>
      <strong>{children}</strong>
      <span aria-hidden="true" className="space-btn-stars-wrap">
        <span className="space-btn-stars block" />
      </span>
      <span aria-hidden="true" className="space-btn-glow">
        <span className="space-btn-circle block" />
        <span className="space-btn-circle block" />
      </span>
    </>
  );
}
