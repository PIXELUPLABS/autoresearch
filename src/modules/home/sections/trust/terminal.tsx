import Image from "next/image";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/motion";
import greenPlate from "./assets/green-plate.png";

/* Continuation lines are indented with padding (not spaces) so they wrap cleanly on phones. */
const commands = [
  "$ git clone \\",
  "https://github.com/hiloopai/silmaril-lean.git",
  "$ cd silmaril-lean",
  "$ make cache",
  "$ make check",
];

/**
 * Figma "Green plate" (3114:3985) + "Terminal" (3114:3987) · 440 × 312.
 * The plate's risograph shader is baked into a 2x PNG export; the
 * commands stay real text.
 */
export function Terminal({ className }: { className?: string }) {
  return (
    <figure className={cn("relative overflow-clip bg-signal-green", className)} {...reveal()}>
      <Image
        src={greenPlate}
        alt=""
        aria-hidden
        fill
        sizes="440px"
        className="pointer-events-none object-cover select-none"
      />
      <div className="relative flex h-full flex-col gap-3.5 p-5 sm:p-6">
        <figcaption className="text-micro text-white/80">Run it yourself</figcaption>
        <pre className="text-code whitespace-pre-wrap text-white [overflow-wrap:anywhere]">
          <code>
            {commands.map((line, i) => (
              <span
                key={line}
                className={cn("block w-fit", !line.startsWith("$") && "pl-[4ch]")}
                {...reveal("type", 350 + i * 380)}
              >
                {line}
                {i === commands.length - 1 && (
                  <span aria-hidden className="ar-cursor ml-[1ch] inline-block h-[1.1em] w-[0.6ch] translate-y-[0.2em] bg-white/90" />
                )}
              </span>
            ))}
          </code>
        </pre>
        <div aria-hidden className="min-h-4 flex-1" />
        <p className="flex items-start gap-2 text-micro text-white/95" {...reveal("fade", 350 + commands.length * 380)}>
          <span aria-hidden className="mt-[3.5px] size-1.5 shrink-0 bg-white" />
          make check compiles every Lean library module
        </p>
        <p className="text-micro text-white/80">Commands from the repository README</p>
      </div>
    </figure>
  );
}
