/**
 * A button label that scrambles into the brand's letters and resolves back,
 * left to right, when its button (the nearest `[data-scramble]`) is hovered or
 * gets keyboard focus. Driven by `ScrambleHover` (components/motion).
 *
 * Screen readers get the plain text; the animated copy is hidden from them.
 * Use only in mono labels, so the scrambled letters keep the label's width.
 */
export function ScrambleText({ children }: { children: string }) {
  return (
    <span>
      <span className="sr-only">{children}</span>
      <span aria-hidden data-scramble-text>
        {children}
      </span>
    </span>
  );
}
