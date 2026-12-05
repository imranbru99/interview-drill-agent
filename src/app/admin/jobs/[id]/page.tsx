import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="stack">
      <div>
        <p className="kicker">{job.type}</p>
        <h1>{job.status}</h1>
      </div>
      <Flash saved={query.saved} note="Job queued." />
      <dl className="meta">
        <div>
          <dt>Created</dt>
          <dd>{formatWhen(job.createdAt)}</dd>
        </div>
        <div>
          <dt>Run at</dt>
          <dd>{formatWhen(job.runAt)}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>By</dt>
          <dd>{job.createdBy?.email || "Desk"}</dd>
        </div>
      </dl>
      <h2>Payload</h2>
      <pre className="paste-block">{job.payload}</pre>
      {job.result ? (
        <>
          <h2>Result</h2>
          <pre className="paste-block">{job.result}</pre>
        </>
      ) : null}
      {job.lastError ? <p className="alert">{job.lastError}</p> : null}
      <p>
        <a href="/admin/jobs">Back to the queue</a>
      </p>
    </article>
  );
}
