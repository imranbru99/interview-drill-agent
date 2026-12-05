import { can, requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const room = can(user, "export.all");
  return (
    <article className="prose">
      <p className="kicker">CSV</p>
      <h1>{room ? "Download the room" : "Download your rows"}</h1>
      <p>
        {room
          ? "This seat can export every paste, every filing, and the card list."
          : "This seat exports your pastes and your filings. The card list is the open shelf, including required words you can already see."}
      </p>
      <p>Cells that begin with a formula mark are prefixed so a spreadsheet does not treat them as formulas.</p>
      <p className="link-row">
        <a className="btn" href="/api/pastes/export">
          Pastes
        </a>
        <a className="btn" href="/api/filings/export">
          Filings
        </a>
        <a className="btn btn-ghost" href="/api/cards/export">
          Cards
        </a>
      </p>
    </article>
  );
}
