import { MissingLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Filings" };

export default async function FilingsPage() {
  await requirePermission("filings.read");
  const filings = await prisma.drillFiling.findMany({
    include: { paste: { include: { user: true, card: true } } },
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Filings</p>
        <h1>Lines on the desk</h1>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Learner</th>
              <th>Card</th>
              <th>Line</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.paste.user.email}</td>
                <td>{filing.paste.card.title}</td>
                <td>
                  <MissingLine missing={filing.missing} line={filing.line} />
                </td>
                <td>{formatWhen(filing.filedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
