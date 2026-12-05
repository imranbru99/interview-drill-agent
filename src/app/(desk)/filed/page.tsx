import { MissingLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Filed" };

export default async function FiledPage() {
  const user = await requireUser();
  const filings = await prisma.drillFiling.findMany({
    where: { paste: { userId: user.id } },
    include: { paste: { include: { card: true } } },
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Filed</p>
        <h1>Lines DRILL has written for you</h1>
        <p>A line names missing required words. Missing: none means every required word was present as a whole token.</p>
      </div>
      {filings.length === 0 ? (
        <p className="empty">Nothing filed yet. Paste an answer, then ask a coach to run due jobs.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Card</th>
                <th>Line</th>
                <th>Filed</th>
              </tr>
            </thead>
            <tbody>
              {filings.map((filing) => (
                <tr key={filing.id}>
                  <td>
                    <a href={`/cards/${filing.paste.cardId}`}>{filing.paste.card.title}</a>
                  </td>
                  <td>
                    <MissingLine missing={filing.missing} line={filing.line} />
                  </td>
                  <td>{formatWhen(filing.filedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
