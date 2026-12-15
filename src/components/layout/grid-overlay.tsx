"use client";

import { useEffect, useState } from "react";

/**
 * [grid] Shows the 6-column layout grid over the page. Toggle with the G key
 * (not while typing), or open the page with `?grid`. Not shown otherwise.
 */
export function GridOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fromUrl = window.setTimeout(() => {
      if (new URLSearchParams(location.search).has("grid")) setOn(true);
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "g" && e.key !== "G") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      setOn((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(fromUrl);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <div className="content grid-6 h-full">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-full bg-[#ff3b6b]/10 outline outline-[#ff3b6b]/35" />
        ))}
      </div>
    </div>
  );
}
