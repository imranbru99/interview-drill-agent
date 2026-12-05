import type { Metadata } from "next";
import { DrillFace, WordList } from "@/components/bits";
import { SEEDED_PROMPT, SEEDED_REQUIRED } from "@/lib/words";

export const metadata: Metadata = {
  title: "The card",
  description: "A Drill Card holds a lane, a title, a prompt, and required whole words.",
};

export default function TheCardPage() {
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">The card</p>
        <h1>Prompt on top. Required words underneath.</h1>
        <p>
          Every card belongs to a lane, such as Functions or Maps. The title is a short name for the coach. The prompt is the
          sentence the learner answers. The required words are the contract: each one must show up as its own token.
        </p>
        <p>
          The list is visible before the paste. There is no hidden string to match character for character. A learner can write
          a long explanation. DRILL only reports which required words never appeared.
        </p>
      </article>
      <DrillFace lane="Functions" prompt={SEEDED_PROMPT} line="Required: function, return" />
      <WordList words={SEEDED_REQUIRED} missing={["return"]} />
      <article className="prose">
        <p>
          Staff and admins open a card for pastes or close it. A closed card stays in the archive with any pastes already
          stored. Learners see open cards on the desk.
        </p>
        <p>
          <a href="/sample">Read the seeded card</a>
        </p>
      </article>
    </div>
  );
}
