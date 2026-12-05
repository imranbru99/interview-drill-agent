import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <article>
      <p className="kicker">Settings</p>
      <h1>Desk flag and names</h1>
      <Flash saved={query.saved} error={query.error} note="Settings saved." />
      <form action={saveSettings} className="stack-form">
        <label className="field">
          <span>Product name</span>
          <input name="companyName" defaultValue={map.companyName || "Drill Card"} maxLength={80} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={map.supportEmail || "hello@drillcard.test"} />
        </label>
        <label className="field">
          <span>Desk name</span>
          <input name="deskName" defaultValue={map.deskName || "Green Desk"} maxLength={80} />
        </label>
        <label className="check">
          <input type="checkbox" name="drillEnabled" defaultChecked={map.drillEnabled === "true"} />
          <span>drillEnabled — file missing words. When off, jobs leave stored lines as filed.</span>
        </label>
        <button className="btn" type="submit">
          Save settings
        </button>
      </form>
    </article>
  );
}
