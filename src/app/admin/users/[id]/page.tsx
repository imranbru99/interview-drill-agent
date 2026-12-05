import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit account" };

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <article>
      <p className="kicker">{user.role.name}</p>
      <h1>{user.name}</h1>
      <Flash saved={query.saved} error={query.error} note="Account saved." />
      <UserForm
        action={saveUser}
        submit="Save account"
        roles={roles}
        canEditRole={actor.role === "ADMIN"}
        user={user}
      />
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="plain-form">
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>I understand this removes the account, its pastes, and its filings.</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users. That action stays with an admin.</p>
      )}
    </article>
  );
}
