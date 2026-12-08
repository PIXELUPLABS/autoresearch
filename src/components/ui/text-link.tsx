import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** AR/Web/Link — mono 12, uppercase, underlined. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={cn(
        "text-label underline decoration-from-font underline-offset-[3px] transition-[opacity,text-underline-offset] duration-300 ease-(--ease-out) hover:underline-offset-[5px] hover:opacity-75 focus-visible:underline-offset-[5px]",
        className,
      )}
    />
  );
}
