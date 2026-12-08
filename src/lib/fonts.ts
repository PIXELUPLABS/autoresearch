import { Geist } from "next/font/google";
import localFont from "next/font/local";

/** AR/Web/Headline * — Season Mix (trial). Only Regular is available locally. */
export const seasonMix = localFont({
  src: [{ path: "../assets/fonts/SeasonMix-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-season-mix",
  display: "swap",
});

/** Wordmark tag + logo — Season Sans. */
export const seasonSans = localFont({
  src: [{ path: "../assets/fonts/SeasonSans-SemiBold.ttf", weight: "600", style: "normal" }],
  variable: "--font-season-sans",
  display: "swap",
});

/** AR/Web/Label, Link, Micro, Code — Paper Mono. */
export const paperMono = localFont({
  src: [
    { path: "../assets/fonts/PaperMono-Regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/PaperMono-Medium.otf", weight: "500", style: "normal" },
  ],
  variable: "--font-paper-mono",
  display: "swap",
});

/** AR/Web/Lead, Body, Small — Geist. */
export const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
  display: "swap",
});

export const fontVariables = [seasonMix, seasonSans, paperMono, geist]
  .map((f) => f.variable)
  .join(" ");
