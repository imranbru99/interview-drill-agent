import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Messages</p>
        <h1>Contact form</h1>
        <p>Messages stay on the desk. Nothing is emailed.</p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>From</th>
              <th>Subject</th>
              <th>Handled</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <a href={`/admin/contacts/${row.id}`}>{row.name}</a>
                  <div className="muted small">{row.email}</div>
                </td>
                <td>{row.subject}</td>
                <td>{row.handled ? "Yes" : "No"}</td>
                <td>{formatWhen(row.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
