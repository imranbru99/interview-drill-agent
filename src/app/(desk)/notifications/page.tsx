import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notices</p>
        <h1>In-app notes</h1>
        <p>These stay on the desk. Drill Card does not email them.</p>
      </div>
      <Flash saved={query.saved} note="Marked read." />
      {notes.length === 0 ? <p className="empty">No notices yet.</p> : null}
      <ul className="stack-list">
        {notes.map((note) => (
          <li className="panel" key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="muted small">
              {formatWhen(note.createdAt)} · {note.read ? "Read" : "Unread"}
            </p>
            {note.read ? null : (
              <form action={markNotificationRead}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn btn-ghost" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
