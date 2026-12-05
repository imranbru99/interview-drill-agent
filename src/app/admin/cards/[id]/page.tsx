import { notFound } from "next/navigation";
import { Flash, MissingLine } from "@/components/bits";
import { CardForm } from "@/components/card-form";
import { prisma } from "@/lib/db";
import { clip, formatWhen } from "@/lib/format";
import { saveCard } from "@/server/card-actions";

export const metadata = { title: "Edit card" };

export default async function EditCardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const card = await prisma.card.findUnique({
    where: { id },
    include: { pastes: { include: { user: true, filing: true }, orderBy: { createdAt: "asc" } } },
  });
  if (!card) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">{card.lane}</p>
        <h1>{card.title}</h1>
      </div>
      <Flash saved={query.saved} note="Card saved." />
      <CardForm action={saveCard} card={card} />
      <h2>Pastes on this card</h2>
      {card.pastes.length === 0 ? <p className="empty">No pastes yet.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Learner</th>
              <th>Paste</th>
              <th>Filing</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {card.pastes.map((paste) => (
              <tr key={paste.id}>
                <td>{paste.user.email}</td>
                <td>{clip(paste.body, 80)}</td>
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
