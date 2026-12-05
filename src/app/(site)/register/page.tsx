import type { Metadata } from "next";
import { StateForm } from "@/components/forms";
import { register } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Open a seat",
  description: "Create a learner account on Drill Card.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <article>
      <div className="prose">
        <p className="kicker">Register</p>
        <h1>Open a learner seat</h1>
        <p>New accounts join as learners. A coach or an admin can change that later. Staff cannot assign a role from this form.</p>
      </div>
      <StateForm action={register} submit="Create the seat">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
        </label>
      </StateForm>
      <p>
        Already have a seat? <a href="/login">Sign in</a>.
      </p>
    </article>
  );
}
