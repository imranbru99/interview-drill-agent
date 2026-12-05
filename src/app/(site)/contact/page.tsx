import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { sendMessage } from "@/server/contact-actions";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Drill Card. Messages stay on the desk. Imran Ahmed reads studio mail at me@imrandev.bd.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const query = await searchParams;
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Contact</p>
        <h1>Write to the Green Desk</h1>
        <p>
          The form stores a message in SQLite for an admin to read. Drill Card does not send email from this page. For the
          studio, use the contact block below.
        </p>
      </div>
      <Flash saved={query.saved} note="The message is on the desk. Nobody was emailed." />
      <StateForm action={sendMessage} submit="Send the message">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required maxLength={160} />
        </label>
        <label className="field">
          <span>Subject</span>
          <input name="subject" required maxLength={140} />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea name="message" required maxLength={4000} />
        </label>
      </StateForm>
      <section className="panel prose">
        <h2>Studio</h2>
        <p>Imran Ahmed</p>
        <p>
          Email: <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>
        </p>
        <p>
          GitHub: <a href="https://github.com/imranbru99">https://github.com/imranbru99</a>
        </p>
      </section>
    </article>
  );
}
