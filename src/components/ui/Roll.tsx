/** Label that rolls up to a lighter copy when its link or button is hovered. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-primary">{children}</span>
      <span aria-hidden="true" className="roll-secondary">
        {children}
      </span>
    </span>
  );
}
