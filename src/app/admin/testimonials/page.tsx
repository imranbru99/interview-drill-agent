import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteContent, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Quotes</p>
        <h1>Words from the desk</h1>
      </div>
      <Flash saved={query.saved} error={query.error} note="Quotes saved." />
      {rows.map((row) => (
        <form action={saveTestimonial} className="panel plain-form" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={row.name} required />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" defaultValue={row.role} required />
          </label>
          <label className="field">
            <span>Quote</span>
            <textarea name="quote" defaultValue={row.quote} required />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={row.published} />
            <span>Published</span>
          </label>
          <button className="btn" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deleteContent} key={`delete-${row.id}`}>
          <input type="hidden" name="kind" value="testimonial" />
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-danger" type="submit">
            Remove {row.name}
          </button>
        </form>
      ))}
      <form action={saveTestimonial} className="panel plain-form">
        <h2>Add a quote</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Role</span>
          <input name="role" required />
        </label>
        <label className="field">
          <span>Quote</span>
          <textarea name="quote" required />
        </label>
        <label className="field">
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={rows.length} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Published</span>
        </label>
        <button className="btn" type="submit">
          Add quote
        </button>
      </form>
    </div>
  );
}
