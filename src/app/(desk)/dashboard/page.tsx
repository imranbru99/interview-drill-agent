import { DrillFace, MissingLine } from "@/components/bits";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { SEEDED_PROMPT } from "@/lib/words";
import { requireUser } from "@/server/session";

export const metadata = { title: "Today" };

export default async function DashboardPage() {
  const user = await requireUser();
  const brand = await getSettings();
  const [openCards, pastes, filings, seeded] = await Promise.all([
    prisma.card.count({ where: { active: true } }),
    prisma.paste.count({ where: { userId: user.id } }),
    prisma.drillFiling.count({ where: { paste: { userId: user.id } } }),
    prisma.paste.findFirst({
      where: { userId: user.id, card: { prompt: SEEDED_PROMPT } },
      include: { card: true, filing: true },
    }),
  ]);
  const unread = await prisma.notification.count({ where: { userId: user.id, read: false } });

  return (
    <div className="stack">
      <div>
        <p className="kicker">{brand.deskName}</p>
        <h1>Hello, {user.name.split(" ")[0]}</h1>
        <p>Paste an answer on an open card. DRILL files the required words that are missing. The paste is not compiled.</p>
      </div>
      {brand.drillEnabled ? (
        <p className="banner">drillEnabled is on. Due jobs write new filing lines.</p>
      ) : (
        <p className="banner warn">drillEnabled is off. Due jobs finish and leave stored lines as filed.</p>
      )}
      <section className="stats">
        <article className="stat">
          <strong>{openCards}</strong>Open cards
        </article>
        <article className="stat">
          <strong>{pastes}</strong>Your pastes
        </article>
        <article className="stat">
          <strong>{filings}</strong>Filed lines
        </article>
        <article className="stat">
          <strong>{unread}</strong>Unread notices
        </article>
      </section>
      {seeded ? (
        <section className="grid-2">
          <DrillFace lane={seeded.card.lane} prompt={seeded.card.prompt} line={seeded.filing?.line || "Not filed yet"} />
          <article className="panel">
            <h2>Your seeded card</h2>
            <p>
              Filed line: <MissingLine missing={seeded.filing?.missing} line={seeded.filing?.line} />
            </p>
            <p className="link-row">
              <a className="btn" href={`/cards/${seeded.cardId}`}>
                Open the card
              </a>
              <a className="btn btn-ghost" href="/filed">
                All filings
              </a>
            </p>
          </article>
        </section>
      ) : (
        <p>
          <a className="btn" href="/cards">
            Browse open cards
          </a>
        </p>
      )}
    </div>
  );
}
