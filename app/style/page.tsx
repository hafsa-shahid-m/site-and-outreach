import VarChip from "../../components/VarChip";

export const metadata = { title: "Style" };

const SIZES = ["--size--1", "--size-0", "--size-1", "--size-2", "--size-3"];
const SPACES = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7"];
const COLOURS = ["--bg", "--ink", "--muted", "--accent"];
const OTHER = ["--measure", "--leading", "--border-width", "--focus-width", "--font-body"];

// YOUR TURN start decisions
// Chapter 2.13. Write your four decisions. Each has a choice, a reason and what you rejected.
const decisions: { title: string; choice: string; reason: string; rejected: string }[] = [
  {
    title: "Type",
    choice: "Inter, in 400 and 700.",
    reason:
      "My pages are short project write-ups about apps I built, and my longest section is one paragraph. A clean sans-serif fits product work and the junior full-stack roles I am applying for.",
    rejected: "Literata and Lora, because they suit long reading like essays, and my pages are short.",
  },
  {
    title: "Space",
    choice: "Seven steps, from 0.25rem to 6rem.",
    reason:
      "Inside a project I use a small gap (--space-3, 1rem) between the problem, the result and the links, so they read as one story. Between SaveBite and the Attendance Management System I use a large gap (--space-6, 4rem), so each project reads as its own block.",
    rejected: "One even gap everywhere, which would make my two projects run together.",
  },
  {
    title: "Colour",
    choice: "Palette A, Green paper, with accent #17604a on background #eef2ec.",
    reason:
      "The accent reaches 6.60 to 1 on my background, above the 4.5 to 1 rule, and it goes only on the main heading so the eye lands there first. Green also matches SaveBite, my latest project, which is about keeping food fresh.",
    rejected: "Palette C, Blue ink, because blue says nothing about my work.",
  },
  {
    title: "A thing only I would have",
    choice: "The SaveBite result line, shown as a short quote under the project.",
    reason:
      "It comes from content/site.md: \"A friend tried it on her own fridge, and it reminded her about food that was about to expire, so she used it first instead of throwing it away.\" It tells someone hiring a junior full-stack developer that the app worked for a real person, not just in a demo, and that line is true and my own.",
    rejected: "A \"Welcome to my portfolio\" banner and skill bars, which fit anyone and which nobody can check.",
  },
];
// YOUR TURN end decisions

export default function StylePage() {
  return (
    <main>
      <h1>Style</h1>
      <p>Every variable this site is built from, shown as it is used. A red chip says a value is missing.</p>

      <section aria-labelledby="sizes-heading">
        <h2 id="sizes-heading">Sizes</h2>
        {SIZES.map((name) => (
          <div key={name} style={{ fontSize: `var(${name})` }}>
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="space-heading">
        <h2 id="space-heading">Spacing</h2>
        {SPACES.map((name) => (
          <div key={name} className="space-row">
            <VarChip name={name} />
            <div className="space-bar" style={{ width: `var(${name})` }} />
          </div>
        ))}
      </section>

      <section aria-labelledby="colour-heading">
        <h2 id="colour-heading">Colour</h2>
        {COLOURS.map((name) => (
          <div key={name} className="swatch-row">
            <div className="swatch" style={{ background: `var(${name})` }} />
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="other-heading">
        <h2 id="other-heading">Width, line height, borders and typeface</h2>
        {OTHER.map((name) => (
          <p key={name}>
            <VarChip name={name} />
          </p>
        ))}
      </section>

      <section aria-labelledby="decisions-heading">
        <h2 id="decisions-heading">Four decisions</h2>
        {decisions.map((decision) => (
          <article key={decision.title} className="card" data-decision>
            <h3>{decision.title}</h3>
            <p>
              <span className="label">Choice</span> {decision.choice}
            </p>
            <p>
              <span className="label">Reason</span> {decision.reason}
            </p>
            <p>
              <span className="label">Rejected</span> {decision.rejected}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
