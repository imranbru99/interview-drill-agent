import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Questions",
  description: "Answers about Drill Card filings, roles, the drillEnabled flag, and what the desk refuses to do.",
};

const faqs = [
  ["Does Drill Card compile my paste?", "No. The paste is stored as text. DRILL splits it into whole words and files the required words that are missing."],
  ["What does Missing: return mean?", "The card required the word return, and that word did not appear as its own token. The seeded answer is filed this way."],
  ["What does Missing: none mean?", "Every required word appeared as a whole token. The desk is not saying the explanation is strong."],
  ["Does returning count as return?", "No. A longer word is a different token. Letter case does not matter. Punctuation is a separator."],
  ["Who can delete a user?", "Only an admin. The delete action checks the role and refuses staff, even if the form is posted by hand."],
  ["Who can edit roles?", "Only an admin. Staff can update contact details on learner accounts. A role change posted by staff is refused."],
  ["What is drillEnabled?", "A desk flag. When it is off, a DRILL job completes and leaves stored lines as filed. When it is on, the job writes new lines."],
  ["Do you email me when a line is filed?", "No. A notice stays on the desk if you leave that preference on. There is no mail delivery."],
  ["Can I pay on this site?", "No. Prices are listed. There is no checkout."],
  ["Can I upload a file?", "No. Pastes are typed or pasted into a text field. The mark register stores a path and a note, not a file."],
];

export default function FaqPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Questions</p>
        <h1>Short answers from the Green Desk</h1>
      </div>
      {faqs.map(([question, answer]) => (
        <article className="panel" key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </article>
      ))}
    </article>
  );
}
