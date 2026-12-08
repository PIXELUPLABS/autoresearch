import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Autoresearch · Can AI prove software works on every input?",
  description: siteConfig.description,
};

export const viewport: Viewport = {
  themeColor: "#f5e9df",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="relative min-h-dvh">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
