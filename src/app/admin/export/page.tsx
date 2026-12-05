import { requirePermission } from "@/server/session";

export const metadata = { title: "Export" };

export default async function AdminExportPage() {
  await requirePermission("export.all");
  return (
    <article className="prose">
      <p className="kicker">CSV</p>
      <h1>Room export</h1>
      <p>Download every paste, every filing, and the card list. Formula-leading cells are prefixed.</p>
      <p className="link-row">
        <a className="btn" href="/api/pastes/export">
          Pastes
        </a>
        <a className="btn" href="/api/filings/export">
          Filings
        </a>
        <a className="btn" href="/api/cards/export">
          Cards
        </a>
      </p>
    </article>
  );
}
