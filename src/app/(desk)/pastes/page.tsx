import { MissingLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { clip, formatWhen } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Pastes" };

export default async function PastesPage() {
  const user = await requireUser();
  const pastes = await prisma.paste.findMany({
    where: { userId: user.id },
    include: { card: true, filing: true },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Pastes</p>
        <h1>Answers you stored</h1>
        <p>Each row is text. Opening the card lets you replace it. The replacement queues another DRILL job.</p>
      </div>
      {pastes.length === 0 ? (
        <p className="empty">
          No pastes yet. <a href="/cards">Choose a card</a>.
        </p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Card</th>
                <th>Paste</th>
                <th>Filing</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody>
              {pastes.map((paste) => (
                <tr key={paste.id}>
                  <td>
                    <a href={`/cards/${paste.cardId}`}>{paste.card.title}</a>
                    <div className="muted small">{paste.card.lane}</div>
                  </td>
                  <td>{clip(paste.body)}</td>
                  <td>
                    <MissingLine missing={paste.filing?.missing} line={paste.filing?.line} />
                  </td>
                  <td>{formatWhen(paste.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
