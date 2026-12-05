import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { enqueueDrillJob, processJobs } from "@/server/admin-actions";
import { can, requireStaffDesk } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  const actor = await requireStaffDesk();
  const query = await searchParams;
  const [jobs, pastes] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.paste.findMany({ include: { card: true, user: true }, orderBy: { createdAt: "asc" } }),
  ]);
  const note =
    query.processed != null
      ? `Processed ${query.processed}. Completed ${query.completed}. Failed ${query.failed}.`
      : "Saved.";
  return (
    <div className="stack">
      <div>
        <p className="kicker">Jobs</p>
        <h1>DRILL queue</h1>
        <p>Run due jobs here, or run npm run jobs on the machine that holds the database. There is no Redis queue.</p>
      </div>
      <Flash saved={query.saved} error={query.error} note={note} />
      {can(actor, "jobs.process") ? (
        <div className="grid-2">
          <form action={processJobs} className="panel">
            <h2>Run the queue</h2>
            <p>Processes every due pending job, up to 25.</p>
            <button className="btn" type="submit">
              Run due jobs
            </button>
          </form>
          <form action={enqueueDrillJob} className="panel plain-form">
            <h2>Queue a pass</h2>
            <label className="field">
              <span>Paste</span>
              <select name="pasteId" defaultValue="">
                <option value="">Every paste</option>
                {pastes.map((paste) => (
                  <option key={paste.id} value={paste.id}>
                    {paste.user.email} · {paste.card.title}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn" type="submit">
              Queue DRILL
            </button>
          </form>
        </div>
      ) : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <a href={`/admin/jobs/${job.id}`}>{job.type}</a>
                </td>
                <td>{job.status}</td>
                <td>{formatWhen(job.createdAt)}</td>
                <td>{job.createdBy?.email || "Desk"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
