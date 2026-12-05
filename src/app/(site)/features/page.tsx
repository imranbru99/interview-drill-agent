import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Cards, whole-word filings, roles, CSV, a journal, and a dark or light field. No compiler and no live model.",
};

const features = [
  ["Cards", "A lane, a title, a prompt, and one to eight required whole words. Open or closed."],
  ["Pastes", "One stored answer per learner per card. Editing the paste queues a fresh DRILL job."],
  ["Filings", "A line that names the missing words, or Missing: none when the list is satisfied."],
  ["Jobs", "A SQLite queue. Run due jobs from the admin button or with npm run jobs. No Redis."],
  ["Roles", "Admin, staff, and learner. Staff server actions cannot edit roles or delete users."],
  ["CSV", "Download pastes, filings, and cards. Learners export their own rows. Coaches can export the room."],
  ["Journal", "Four essays about whole words, coach lists, the missing line, and roles. Editable in admin."],
  ["Field", "Black field and green type, with a light theme for the rest of the page. The choice is saved in this browser."],
];

export default function FeaturesPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Features</p>
        <h1>What the desk actually does</h1>
        <p>
          Drill Card is a filing desk for interview practice. It compares whole words. It does not compile a paste, call a
          model, send mail, charge a card, or accept an upload.
        </p>
      </div>
      <div className="grid-2">
        {features.map(([title, copy]) => (
          <article className="panel" key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
