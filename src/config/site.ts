/** Site-wide links and copy. Real URLs are placeholders until supplied. */
export const siteConfig = {
  name: "Autoresearch",
  description:
    "We use AI agent swarms and an independent proof checker to prove that real compiled binaries meet their specs on every possible input.",
  nav: [
    { label: "Research", href: "#how-it-works" },
    { label: "Proofs", href: "#proof" },
    { label: "Blog", href: "#" },
    { label: "About", href: "#team" },
  ],
  links: {
    github: "https://github.com/",
  },
} as const;
