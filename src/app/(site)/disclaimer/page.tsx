import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Drill Card files missing words. It is not a compiler, a hiring test, or professional advice.",
};

export default function DisclaimerPage() {
  return (
    <article className="prose">
      <p className="kicker">Disclaimer</p>
      <h1>A missing word is not a verdict</h1>
      <p>
        Drill Card does not compile, execute, or score a program. Missing: return means the required word was absent. It does
        not mean the explanation failed an interview, and Missing: none does not mean the explanation would pass one.
      </p>
      <p>
        The desk is not legal advice, medical advice, or employment advice. Coaches decide what the words mean in a real
        conversation. Sample cards use ordinary programming vocabulary. They are practice prompts, not tasks to run on a machine.
      </p>
      <p>
        Journal posts describe how this product files words. They are written by the sample studio staff and can be edited.
        Prices are listed and are not a bill.
      </p>
    </article>
  );
}
