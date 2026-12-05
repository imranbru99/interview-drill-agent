import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { login } from "@/server/auth-actions";
import { safeNext } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Drill Card desk.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = safeNext(query.next || "/dashboard");
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Sign in</p>
        <h1>Open the Green Desk</h1>
        <p>Use the email and password for your seat. Sample accounts are listed for this local install.</p>
      </div>
      <StateForm action={login} submit="Sign in">
        <input type="hidden" name="next" value={next} />
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required minLength={8} />
        </label>
      </StateForm>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Seat</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Admin</td>
              <td>admin@drillcard.test</td>
              <td>Admin12345!</td>
            </tr>
            <tr>
              <td>Staff</td>
              <td>staff@drillcard.test</td>
              <td>Staff12345!</td>
            </tr>
            <tr>
              <td>Learner</td>
              <td>user@drillcard.test</td>
              <td>User12345!</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        New here? <a href="/register">Open a learner seat</a>.
      </p>
    </article>
  );
}
