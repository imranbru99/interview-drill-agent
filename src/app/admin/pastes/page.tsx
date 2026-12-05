import { MissingLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { clip, formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pastes" };

export default async function AdminPastesPage() {
  await requirePermission("pastes.read.all");
  const pastes = await prisma.paste.findMany({
    include: { user: true, card: true, filing: true },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Pastes</p>
        <h1>Every stored answer</h1>
        <p>Bodies are text. The audit log records that a paste was saved, not the full body.</p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Learner</th>
              <th>Card</th>
              <th>Paste</th>
              <th>Filing</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {pastes.map((paste) => (
              <tr key={paste.id}>
                <td>{paste.user.email}</td>
                <td>
                  <a href={`/admin/cards/${paste.cardId}`}>{paste.card.title}</a>
                </td>
                <td>{clip(paste.body, 72)}</td>
                <td>
                  <MissingLine missing={paste.filing?.missing} line={paste.filing?.line} />
                </td>
                <td>{formatWhen(paste.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
