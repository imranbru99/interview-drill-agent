import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";

export const metadata = { title: "Cards" };

export default async function AdminCardsPage() {
  const cards = await prisma.card.findMany({
    include: { author: true, _count: { select: { pastes: true } } },
    orderBy: { createdAt: "asc" },
  });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Cards</p>
          <h1>The shelf</h1>
        </div>
        <a className="btn" href="/admin/cards/new">
          Add a card
        </a>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Lane</th>
              <th>Required</th>
              <th>Pastes</th>
              <th>Open</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => (
              <tr key={card.id}>
                <td>
                  <a href={`/admin/cards/${card.id}`}>{card.title}</a>
                  <div className="muted small">{card.author?.name || "No author"}</div>
                </td>
                <td>{card.lane}</td>
                <td>{card.requiredWords}</td>
                <td>{card._count.pastes}</td>
                <td>{card.active ? "Yes" : "No"}</td>
                <td>{formatWhen(card.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
