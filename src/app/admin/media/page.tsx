import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteContent, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Marks" };

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Marks</p>
        <h1>Named paths</h1>
        <p>This register stores a local path and a note. It does not upload a file.</p>
      </div>
      <Flash saved={query.saved} error={query.error} note="Mark register saved." />
      {rows.map((row) => (
        <form action={saveMedia} className="panel plain-form" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={row.name} required />
          </label>
          <label className="field">
            <span>Path</span>
            <input name="path" defaultValue={row.path} required />
          </label>
          <label className="field">
            <span>MIME</span>
            <input name="mime" defaultValue={row.mime} required />
          </label>
          <label className="field">
            <span>Note</span>
            <textarea name="note" defaultValue={row.note} />
          </label>
          <button className="btn" type="submit">
            Save mark
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deleteContent} key={`delete-${row.id}`}>
          <input type="hidden" name="kind" value="media" />
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-danger" type="submit">
            Remove {row.name}
          </button>
        </form>
      ))}
      <form action={saveMedia} className="panel plain-form">
        <h2>Add a path</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Path</span>
          <input name="path" placeholder="/sample" required />
        </label>
        <label className="field">
          <span>MIME</span>
          <input name="mime" placeholder="text/html" required />
        </label>
        <label className="field">
          <span>Note</span>
          <textarea name="note" />
        </label>
        <button className="btn" type="submit">
          Add mark
        </button>
      </form>
    </div>
  );
}
