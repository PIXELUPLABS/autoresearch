import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * AR/Web/Link — mono 12, uppercase, underlined. On hover (and keyboard focus)
 * the underline wipes: it slides out to the right and draws back in from the
 * left, staying on its line (`.ar-link-line` in app/motion.css). Non-text
 * children (e.g. an arrow) sit outside the underline.
 */
export function TextLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={cn("text-label text-balance", className)}>
      {wrapText(children)}
    </Link>
  );
}

function wrapText(children: React.ReactNode): React.ReactNode {
  const list = Array.isArray(children) ? children : [children];
  const out: React.ReactNode[] = [];
  let text: React.ReactNode[] = [];
  const flush = () => {
    if (text.length) out.push(<span key={out.length} className="ar-link-line">{text}</span>);
    text = [];
  };
  // Strings and inline text spans (e.g. sr-only suffixes) join the underlined run; other elements break it.
  list.forEach((child) => {
    const isText =
      typeof child === "string" ||
      typeof child === "number" ||
      (typeof child === "object" && child !== null && "type" in child && child.type === "span");
    if (isText) text.push(child);
    else {
      flush();
      out.push(child);
    }
  });
  flush();
  return out;
}
