import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { processJobs } from "@/server/admin-actions";
import { can, requireStaffDesk } from "@/server/session";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const user = await requireStaffDesk();
  const brand = await getSettings();
  const [cards, pastes, filings, users, pending] = await Promise.all([
    prisma.card.count(),
    prisma.paste.count(),
    prisma.drillFiling.count(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
  ]);
  const links = [
    ["/admin/cards", "Cards"],
    ["/admin/pastes", "Pastes"],
    ["/admin/filings", "Filings"],
    ["/admin/users", "Accounts"],
    ["/admin/roles", "Roles"],
    ["/admin/permissions", "Permissions"],
    ["/admin/jobs", "Jobs"],
    ["/admin/blog", "Journal"],
    ["/admin/contacts", "Messages"],
    ["/admin/testimonials", "Quotes"],
    ["/admin/pricing", "Prices"],
    ["/admin/media", "Marks"],
    ["/admin/notifications", "Notices"],
    ["/admin/audit", "Audit"],
    ["/admin/export", "CSV"],
    ["/admin/settings", "Settings"],
  ];
  return (
    <div className="stack">
      <div>
        <p className="kicker">{brand.deskName}</p>
        <h1>Admin overview</h1>
        <p>
          drillEnabled is {brand.drillEnabled ? "on" : "off"}. Staff write cards. Only an admin can edit roles or delete users.
        </p>
      </div>
      <section className="stats">
        <article className="stat">
          <strong>{cards}</strong>Cards
        </article>
        <article className="stat">
          <strong>{pastes}</strong>Pastes
        </article>
        <article className="stat">
          <strong>{filings}</strong>Filings
        </article>
        <article className="stat">
          <strong>{users}</strong>Accounts
        </article>
      </section>
      <p>{pending} job{pending === 1 ? "" : "s"} waiting.</p>
      {can(user, "jobs.process") ? (
        <form action={processJobs}>
          <button className="btn" type="submit">
            Run due jobs
          </button>
        </form>
      ) : null}
      <nav className="admin-links" aria-label="Admin sections">
        {links.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
