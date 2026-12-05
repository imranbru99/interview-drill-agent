import type { Metadata } from "next";
import { DrillFace, WordList } from "@/components/bits";
import { prisma } from "@/lib/db";
import { SEEDED_ANSWER, SEEDED_LINE, SEEDED_MISSING, SEEDED_PROMPT, SEEDED_REQUIRED } from "@/lib/words";

export const metadata: Metadata = {
  title: "Sample",
  description: "The seeded Drill Card prompt, the paste that contains function and omits return, and the filing Missing: return.",
};

export default async function SamplePage() {
  let filed = false;
  try {
    const row = await prisma.drillFiling.findFirst({
      where: { line: SEEDED_LINE, paste: { card: { prompt: SEEDED_PROMPT } } },
    });
    filed = Boolean(row);
  } catch {
    filed = false;
  }

  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Sample</p>
        <h1>The seeded card files return</h1>
        <p>
          This is the card the install ships with. The prompt is fixed. The required words are function and return. Lena Ortiz
          pasted an answer that contains function and does not contain return. DRILL filed the missing word.
        </p>
      </div>
      <DrillFace lane="Functions" prompt={SEEDED_PROMPT} line={SEEDED_LINE} />
      <section className="panel">
        <h2>Required words</h2>
        <WordList words={SEEDED_REQUIRED} missing={[SEEDED_MISSING]} />
        <h2>Pasted answer</h2>
        <pre className="paste-block">{SEEDED_ANSWER}</pre>
        <p>
          The token function is present. The token return is not. The filed line is {SEEDED_LINE}.
          {filed ? " The Green Desk has this filing stored." : " Sign in after setup to see the stored filing."}
        </p>
        <p className="muted small">The paste is shown as text. Drill Card does not compile it and does not run it.</p>
      </section>
    </article>
  );
}
