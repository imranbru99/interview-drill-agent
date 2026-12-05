import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Drill Card stores: accounts, pastes, filings, a session cookie, and a theme choice in this browser.",
};

export default function PrivacyPage() {
  return (
    <article className="prose">
      <p className="kicker">Privacy</p>
      <h1>What stays on the desk</h1>
      <p>
        An account stores a name, an email, a password hash, an optional phone and address, a role, and whether you want an
        in-app notice when DRILL files a line. A paste stores the text you submitted on a card. A filing stores the missing
        words and the line. Contact messages store the name, email, subject, and message you typed.
      </p>
      <p>
        Sign-in uses an httpOnly cookie named drillcard_session. The cookie holds a signed HS256 token. JavaScript on the page
        cannot read it. The theme choice, light or dark, is stored in localStorage under drillcard-theme and is not sent to
        the server.
      </p>
      <p>
        The desk does not sell this data, does not send email, and does not hand pastes to a live model. CSV downloads are
        available to the signed-in person for their own rows, and to staff for the room. Admins can remove an account. Staff
        cannot.
      </p>
      <p>
        The database is a SQLite file at prisma/dev.db on the machine that runs this install. Questions about the studio go to
        me@imrandev.bd.
      </p>
    </article>
  );
}
