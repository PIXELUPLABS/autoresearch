/** Copy for the four steps of Figma "A3 · How it works" (3114:4121), word for word. */
export type Step = {
  n: "01" | "02" | "03" | "04";
  title: string;
  /** Dashed "in development" tag under the title (step 04). */
  tag?: string;
  rows: readonly { key: "Input" | "Process" | "Output"; text: string }[];
};

export const steps = [
  {
    n: "01",
    title: "Lift the compiled binary",
    rows: [
      {
        key: "Input",
        text: "An unmodified executable or shared library, such as an x86-64 Linux ELF binary or a WebAssembly module.",
      },
      {
        key: "Process",
        text: "Decodes machine instructions and dynamic linking tables into Lean 4 semantics, then lifts control flow into structured SSA IR. The program is never rewritten.",
      },
      { key: "Output", text: "A faithful formal model of what the compiled bytes actually do." },
    ],
  },
  {
    n: "02",
    title: "Swarm the proof search",
    rows: [
      {
        key: "Input",
        text: "The lifted model, plus the properties to prove, such as no out-of-bounds memory access or equivalence to a spec.",
      },
      {
        key: "Process",
        text: "Swarms of AI agents work in parallel in isolated sandboxes, proposing invariants, splitting goals into reusable lemmas, and writing Lean 4 proofs.",
      },
      { key: "Output", text: "Candidate proofs and compositional intermediate specs." },
    ],
  },
  {
    n: "03",
    title: "Verify with an independent kernel",
    rows: [
      { key: "Input", text: "Candidate proofs from the swarm." },
      {
        key: "Process",
        text: "A small, independent Lean 4 kernel checks every inference step from the axioms up. If an agent gets a single edge case wrong, the proof is rejected.",
      },
      { key: "Output", text: "A machine-checked theorem anyone can re-run locally in seconds." },
    ],
  },
  {
    n: "04",
    title: "Store & compose the knowledge",
    tag: "In development: category.wiki",
    rows: [
      { key: "Input", text: "Checked proofs, specifications, and logic translations." },
      {
        key: "Process",
        text: "Proofs are stored by content address, so downstream projects inherit verified dependencies instead of re-proving them.",
      },
      { key: "Output", text: "Shared, composable formal infrastructure across languages and proof assistants." },
    ],
  },
] as const satisfies readonly Step[];

export const limitsTitle = "What this does not solve yet";
export const limitsText =
  "A proof is only as strong as its top-level spec and hardware assumptions. Whether a spec captures what people actually intend still needs expert review. Our user-space ELF proofs assume the Linux kernel and CPU microcode behave as documented. Scaling to large C/C++ libraries like SQLite (libsqlite3.so) is active research, not a finished product.";

export const elfBytes = ["7F 45 4C 46 02 01 01 00", "00 00 00 00 00 00 00 00", "03 00 3E 00 01 00 00 00"] as const;
