/*
 * [grid] The page's layout grid — 6 columns inside the content box.
 *
 * At 1440 the content box is 1200 wide (120 inset each side): 6 columns of
 * 140 with 72 gutters, so two columns + a gutter = 352, the A2 / A5 card width,
 * and three two-column cards fill the row exactly. As shares of the content
 * box: column 11.6667%, gutter 6%, column + gutter 17.6667%.
 *
 * Flow layouts use the `.grid-6` utility (globals.css). Absolutely positioned
 * pieces inside a `.frame` (whose 100% is the frame width, content inset
 * included) use the helpers below, which resolve to the same lines.
 */

const COL = 0.116667;
const GUT = 0.06;
const STEP = COL + GUT;

/** Content box width inside a `.frame`-sized containing block. */
const CONTENT = "(100% - 2 * var(--content-inset))";

/** x of column `k`'s left edge (1-based: 1…6). */
export const colStart = (k: number) => `calc(var(--content-inset) + ${CONTENT} * ${((k - 1) * STEP).toFixed(6)})`;

/** x of column `k`'s right edge (1-based: 1…6). */
export const colEnd = (k: number) => `calc(var(--content-inset) + ${CONTENT} * ${((k - 1) * STEP + COL).toFixed(6)})`;

/** Distance from the right edge of the containing block to column `k`'s right edge — for `right:`. */
export const colEndFromRight = (k: number) => `calc(var(--content-inset) + ${CONTENT} * ${((6 - k) * STEP).toFixed(6)})`;

/** Width of `n` columns and the gutters between them. */
export const span = (n: number) => `calc(${CONTENT} * ${(n * COL + (n - 1) * GUT).toFixed(6)})`;
