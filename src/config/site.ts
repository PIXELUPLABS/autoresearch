/** Site-wide links and copy. [links] URLs from autoresearch.inc and the hiloopai GitHub org. */
export const siteConfig = {
  name: "Autoresearch",
  description:
    "We use AI agent swarms and an independent proof checker to prove that real compiled binaries meet their specs on every possible input.",
  nav: [
    { label: "Research", href: "#how-it-works" },
    { label: "Proofs", href: "#proof" },
    { label: "Blog", href: "https://autoresearch.inc/blog/" },
    { label: "About", href: "#team" },
  ],
  links: {
    silmaril: "https://github.com/hiloopai/silmaril-lean",
    piloop: "https://github.com/hiloopai/piloop",
    blog: "https://autoresearch.inc/blog/",
    careers: "https://autoresearch.inc/careers/",
    about: "https://autoresearch.inc/about/",
    email: "mailto:founders@autoresearch.inc",
    legal: [
      { label: "Security", href: "https://autoresearch.inc/security/" },
      { label: "Privacy", href: "https://autoresearch.inc/privacy/" },
      { label: "Terms", href: "https://autoresearch.inc/terms/" },
      { label: "Subprocessors", href: "https://autoresearch.inc/subprocessors/" },
    ],
  },
} as const;
