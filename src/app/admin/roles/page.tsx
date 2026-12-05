import { prisma } from "@/lib/db";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Roles</p>
        <h1>Admin, staff, and learner</h1>
        <p>Staff can read this list. Only an admin can save a role. The server action refuses everyone else.</p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <a href={`/admin/roles/${role.id}`}>{role.name}</a>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
                <td>{role.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
