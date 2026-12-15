import type { Metadata, Viewport } from "next";
import { GridOverlay } from "@/components/layout/grid-overlay";
import { SiteHeader } from "@/components/layout/site-header";
import { InlineScript } from "@/components/motion/inline-script";
import { ShuffleHover } from "@/components/motion/shuffle-hover";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { MOTION_BOOT } from "@/lib/motion";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Autoresearch · Can AI prove software works on every input?",
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: "#f5e9df",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-motion is set by the boot script before first paint
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <InlineScript html={MOTION_BOOT} />
      </head>
      <body className="relative min-h-dvh">
        <SiteHeader />
        {children}
        <ShuffleHover />
        <GridOverlay />
      </body>
    </html>
  );
}
