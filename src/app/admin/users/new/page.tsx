import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <article>
      <p className="kicker">Accounts</p>
      <h1>Add an account</h1>
      <UserForm action={saveUser} submit="Create account" roles={roles} canEditRole={actor.role === "ADMIN"} />
    </article>
  );
}
