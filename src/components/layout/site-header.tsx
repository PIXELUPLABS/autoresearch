"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { delay } from "@/lib/motion";

/**
 * Figma "Header" (3114:4379): 56px bar over the hero, logo · centred nav ·
 * lime CTA flush to the right frame line, full-width hairline below.
 * Below 1024px the nav and CTA move into a full-screen menu.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="ar-intro-fade absolute inset-x-0 top-0 z-30 [--dur:0.8s]">
      <div className="frame flex h-14 items-center justify-between pl-(--content-inset) pr-(--frame-inset)">
        <Link href="/" aria-label="Autoresearch home" className="relative z-10">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex gap-9">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="relative font-mono text-[12px] leading-[14px] tracking-[0.06em] text-ink uppercase after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-(--ease-out) hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink variant="lime" href={siteConfig.links.github}>
            Inspect Silmaril on GitHub
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 -mr-2 flex size-11 items-center justify-center lg:hidden"
        >
          <span className="relative block h-[9px] w-5">
            <span className={cn("absolute left-0 h-px w-5 bg-ink transition-transform", open ? "top-1 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-5 bg-ink transition-transform", open ? "top-1 -rotate-45" : "top-2")} />
          </span>
        </button>
      </div>
      <div aria-hidden className="h-px w-full bg-ink/14" />

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 top-14 z-20 bg-paper lg:hidden"
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-between px-(--content-inset) pt-10 pb-8">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item, i) => (
              <li key={item.label} className="ar-intro border-b border-ink/14 [--dur:0.7s]" style={delay(60 + i * 50)}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 text-headline-m"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink variant="lime" href={siteConfig.links.github} className="ar-intro w-full justify-between [--dur:0.7s]" style={delay(280)}>
            Inspect Silmaril on GitHub
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
