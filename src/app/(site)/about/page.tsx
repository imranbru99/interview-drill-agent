import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Drill Card is a practice desk for interview answers. It files missing whole words and does not compile pastes.",
};

export default function AboutPage() {
  return (
    <article className="prose">
      <p className="kicker">About</p>
      <h1>A desk for the words an answer still owes</h1>
      <p>
        Drill Card is a practice desk for people preparing to talk about programs in an interview. A coach writes a card.
        The card has a prompt and a list of required whole words. A learner pastes an answer. A DRILL job files the required
        words that are missing.
      </p>
      <p>
        The product is named for that card. The field is black. The type is green. A light theme is available for rooms that
        prefer a pale field, and the sample card itself stays a black plate with green type in both themes.
      </p>
      <p>
        The desk is run as a studio product by Imran Ahmed. The sample cohort lives on the Green Desk: Nadia Cole keeps the
        admin seat, Owen Briggs coaches, and Lena Ortiz practices. Their accounts are local sample logins for this install.
      </p>
      <p>
        Drill Card does not invent prompts with a live model. It does not send email, take payment, or accept uploads. Cards,
        pastes, and filings stay in the SQLite file on this desk.
      </p>
      <p>
        <a className="btn" href="/contact">
          Write to the studio
        </a>
      </p>
    </article>
  );
}
