/**
 * A button label whose letters shuffle on hover (as in sui.io's footer): a
 * random handful of them flicker through random glyphs, one after another,
 * then settle. Plays when its button (the nearest `[data-shuffle]`) is
 * hovered or gets keyboard focus. Driven by `ShuffleHover` (components/motion).
 *
 * Each letter is its own span so it can flicker on its own. Screen readers get
 * the plain text; the animated copy is hidden from them. Use only in mono
 * labels, so a flickering glyph keeps its letter's width.
 */
export function ShuffleText({ children }: { children: string }) {
  return (
    <span>
      <span className="sr-only">{children}</span>
      <span aria-hidden data-shuffle-text>
        {[...children].map((char, i) =>
          char === " " ? " " : (
            <span key={i} data-char={char}>
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
