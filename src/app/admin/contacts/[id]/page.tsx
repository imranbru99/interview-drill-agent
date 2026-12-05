import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { setContactHandled } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("messages.read");
  const { id } = await params;
  const query = await searchParams;
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <article className="stack">
      <div>
        <p className="kicker">{row.email}</p>
        <h1>{row.subject}</h1>
        <p className="muted">
          {row.name} · {formatWhen(row.createdAt)}
        </p>
      </div>
      <Flash saved={query.saved} note="Message updated." />
      <p className="panel">{row.message}</p>
      <form action={setContactHandled} className="plain-form">
        <input type="hidden" name="id" value={row.id} />
        <label className="check">
          <input type="checkbox" name="handled" defaultChecked={row.handled} />
          <span>Handled</span>
        </label>
        <button className="btn" type="submit">
          Save
        </button>
      </form>
    </article>
  );
}
