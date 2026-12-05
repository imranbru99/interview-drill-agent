import { prisma } from "@/lib/db";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  const permissions = await prisma.permission.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { key: "asc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Permissions</p>
        <h1>What each key allows</h1>
        <p>
          users.delete and roles.write are kept off the staff role. Even if they were granted here, the server actions still
          refuse a staff session.
        </p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Key</th>
              <th>Name</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>
                  {permission.name}
                  <div className="muted small">{permission.description}</div>
                </td>
                <td>{permission.roles.map((row) => row.role.name).sort().join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
