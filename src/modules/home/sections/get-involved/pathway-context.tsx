"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type PathwayState = { active: number; setActive: (i: number) => void };

const PathwayContext = createContext<PathwayState | null>(null);

/** Shares the selected pathway between the intro list and the tabbed card. */
export function PathwayProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  return <PathwayContext value={{ active, setActive }}>{children}</PathwayContext>;
}

export function usePathway() {
  const ctx = useContext(PathwayContext);
  if (!ctx) throw new Error("usePathway must be used inside <PathwayProvider>");
  return ctx;
}
