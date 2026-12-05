import { splitMissing } from "@/lib/words";

const ERRORS: Record<string, string> = {
  confirm: "Tick the confirm box before deleting an account.",
  self: "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one active admin.",
  email: "Enter a valid support email.",
  description: "Write a role description of at least 8 characters.",
  paste: "That paste is not on the desk.",
  fields: "Fill in the required fields.",
};

export function Flash({
  saved,
  error,
  note,
}: {
  saved?: string;
  error?: string;
  note?: string;
}) {
  if (error) {
    return (
      <p className="alert" role="alert">
        {ERRORS[error] || "The desk could not save that."}
      </p>
    );
  }
  if (saved === "queued") {
    return (
      <p className="notice" role="status">
        A DRILL job for that paste is already waiting.
      </p>
    );
  }
  if (saved) {
    return (
      <p className="notice" role="status">
        {note || "Saved."}
      </p>
    );
  }
  return null;
}

export function WordList({ words, missing }: { words: string[]; missing?: string[] }) {
  const miss = new Set(missing ?? []);
  return (
    <ul className="word-list">
      {words.map((word) => (
        <li key={word} className={miss.has(word) ? "word-chip missing" : "word-chip"}>
          {word}
        </li>
      ))}
    </ul>
  );
}

export function DrillFace({
  lane,
  prompt,
  line,
}: {
  lane: string;
  prompt: string;
  line?: string;
}) {
  return (
    <article className="drill-card">
      <p className="lane">{lane}</p>
      <h2 className="drill-prompt">{prompt}</h2>
      <div className="drill-rule" aria-hidden="true" />
      {line ? <p className="drill-line">{line}</p> : <p className="drill-blank">Paste an answer. DRILL files missing words.</p>}
    </article>
  );
}

export function MissingLine({ missing, line }: { missing?: string | null; line?: string | null }) {
  if (!line) return <span className="muted">Not filed yet</span>;
  const words = splitMissing(missing || "");
  if (!words.length) return <span className="ok">{line}</span>;
  return <span className="bad">{line}</span>;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="empty">{children}</p>;
}
