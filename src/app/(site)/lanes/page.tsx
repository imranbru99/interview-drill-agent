import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lanes",
  description: "Drill Card groups practice cards into lanes such as Functions, Maps, Lines, Lookup, Loops, and Notes.",
};

const lanes = [
  ["Functions", "Prompts about naming a function and saying what it hands back. The seeded card lives here."],
  ["Maps", "Prompts about a key kept beside a value."],
  ["Lines", "Prompts about a queue, with words for the two ends."],
  ["Lookup", "Prompts about an index and why a lookup uses it."],
  ["Loops", "Prompts about repeating work and keeping a count."],
  ["Notes", "Prompts about a comment written for a later reader."],
];

export default function LanesPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Lanes</p>
        <h1>Six lanes on the seeded desk</h1>
        <p>
          A lane is a shelf, not a score. Coaches file cards onto a lane so a learner can practice one kind of explanation at
          a time. The seeded install opens six lanes. Three already have a paste from Lena Ortiz. Three are still waiting.
        </p>
      </div>
      <div className="grid-2">
        {lanes.map(([name, copy]) => (
          <article className="panel" key={name}>
            <h2>{name}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
