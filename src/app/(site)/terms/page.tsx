import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using Drill Card as a practice desk. Pastes are text. The desk does not compile them.",
};

export default function TermsPage() {
  return (
    <article className="prose">
      <p className="kicker">Terms</p>
      <h1>Use the desk as a practice room</h1>
      <p>
        Drill Card gives you cards, a place to paste an answer, and a filing of missing whole words. You keep the copyright in
        your paste. You give the desk permission to store it, show it to you, and show it to staff who already can read the room.
      </p>
      <p>
        Do not paste material you have no right to store. Do not try to break the desk, probe other accounts, or treat the
        filing as a hiring decision. Sample logins are for this install. Do not reuse those passwords anywhere else.
      </p>
      <p>
        Listed prices are not an offer that this website can complete. There is no checkout. The studio can refuse a seat.
        These terms are the rules of the product. They are not a contract drafted for a specific employer.
      </p>
      <p>If a page fails, your saved cards and filings are meant to stay as they were. Write to me@imrandev.bd if a stored row looks wrong.</p>
    </article>
  );
}
