import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { saveDeskSettings } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <article>
      <p className="kicker">Settings</p>
      <h1>Notices and password</h1>
      <Flash saved={query.saved} note="Settings saved." />
      <StateForm action={saveDeskSettings} submit="Save settings">
        <label className="check">
          <input type="checkbox" name="notifyOnDrill" defaultChecked={user.notifyOnDrill} />
          <span>Leave an in-app notice when DRILL files a line for me</span>
        </label>
        <label className="field">
          <span>Current password</span>
          <input name="currentPassword" type="password" autoComplete="current-password" />
        </label>
        <label className="field">
          <span>New password</span>
          <input name="nextPassword" type="password" autoComplete="new-password" />
        </label>
        <p className="muted small">Leave both password fields empty to keep the current password.</p>
      </StateForm>
    </article>
  );
}
