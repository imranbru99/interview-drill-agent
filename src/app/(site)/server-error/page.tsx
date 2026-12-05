import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when Drill Card cannot finish a page. Saved cards and filings stay as they were.",
};

export default function ServerErrorPage() {
  return (
    <article className="prose">
      <p className="kicker">Server error</p>
      <h1>When a page cannot finish</h1>
      <p>
        If a view fails, Drill Card shows a short screen with a way to try again. A saved card, a paste, and a filed line are
        not deleted by that screen. The reference code, when one is shown, is for the person who runs this install.
      </p>
      <p>
        There is no separate /500 address. This page explains the failure screen. You can return home, open the sample card,
        or write to the studio if the same page keeps failing.
      </p>
      <p className="link-row">
        <a className="btn" href="/">
          Home
        </a>
        <a className="btn btn-ghost" href="/contact">
          Contact
        </a>
      </p>
    </article>
  );
}
