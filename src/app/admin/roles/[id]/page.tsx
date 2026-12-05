import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireStaffDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaffDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const granted = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <article>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <Flash saved={query.saved} error={query.error} note="Role saved." />
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="stack-form">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={granted.has(permission.id)} />
                <span>
                  {permission.name}
                  <span className="muted"> · {permission.key}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="stack">
          <p>{role.description}</p>
          <p className="muted">Staff cannot edit roles. The save action is admin only.</p>
          <ul>
            {permissions
              .filter((permission) => granted.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} <span className="muted">({permission.key})</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </article>
  );
}
