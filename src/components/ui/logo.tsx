import { cn } from "@/lib/cn";

// Figma "AR/Logo" (2673:152): a 6×5 dot-matrix arrow + "AUTO-RE".
const DOTS: Array<[number, number]> = [
  [0, 2], [1, 2], [2, 2], [3, 2], [3, 0], [3, 4], [4, 2], [4, 1], [4, 3], [5, 2],
];

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[4.55px] text-ink-brown", className)}>
      <svg aria-hidden width="14.4" height="12" viewBox="0 0 14.4 12" className="shrink-0 fill-current">
        {DOTS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x * 2.4} y={y * 2.4} width="2.4" height="2.4" />
        ))}
      </svg>
      <span className="font-wordmark text-[16.127px] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap">AUTO-RE</span>
    </span>
  );
}
