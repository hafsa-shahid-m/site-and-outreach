import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>
        I&apos;m Hafsa Shahid, a final-year computer science student who builds
        full-stack and AI apps, and my latest project is SaveBite, a Flutter app
        that reminds you before groceries go bad and suggests what to cook with
        them.
      </h1>
      <p>
        I&apos;m looking for a junior full-stack role starting June 2027, or an
        internship sooner; email me at{" "}
        <a href="mailto:hafsashahid.m@gmail.com">hafsashahid.m@gmail.com</a>.
      </p>
      {/* YOUR TURN end home-hero */}
      {/* YOUR TURN start project-cards */}
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.what}</p>
            <p>{p.why}</p>
            <p>{p.result}</p>
            {p.link ? <a href={p.link}>Open {p.title} prototype</a> : <p>{p.noLinkReason}</p>}
          </li>
        ))}
      </ul>
      {/* YOUR TURN end project-cards */}
    </main>
  );
}
