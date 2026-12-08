"use client";

/**
 * Inline script that runs during HTML parsing on a full page load.
 * The type switch keeps React from warning about rendering a <script>
 * (see Next's "Preventing flash before hydration" guide).
 */
export function InlineScript({ html }: { html: string }) {
  const isServer = typeof window === "undefined";
  return (
    <script
      type={isServer ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
