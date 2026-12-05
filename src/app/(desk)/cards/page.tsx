import { MissingLine, WordList } from "@/components/bits";
import { prisma } from "@/lib/db";
import { parseRequiredWords } from "@/lib/words";
import { requireUser } from "@/server/session";

export const metadata = { title: "Cards" };

export default async function CardsPage({ searchParams }: { searchParams: Promise<{ lane?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const lane = (query.lane || "").trim();
  const cards = await prisma.card.findMany({
    where: { active: true, ...(lane ? { lane } : {}) },
    orderBy: { createdAt: "asc" },
  });
  const lanes = await prisma.card.findMany({
    where: { active: true },
    distinct: ["lane"],
    select: { lane: true },
    orderBy: { lane: "asc" },
  });
  const pastes = await prisma.paste.findMany({
    where: { userId: user.id },
    include: { filing: true },
  });
  const byCard = new Map(pastes.map((paste) => [paste.cardId, paste]));

  return (
    <div className="stack">
      <div>
        <p className="kicker">Cards</p>
        <h1>Open prompts</h1>
        <p>Each card lists the words your paste should contain. Pick a lane or read the whole shelf.</p>
      </div>
      <p className="cluster">
        <a href="/cards">All lanes</a>
        {lanes.map((item) => (
          <a key={item.lane} href={`/cards?lane=${encodeURIComponent(item.lane)}`}>
            {item.lane}
          </a>
        ))}
      </p>
      <div className="grid-2">
        {cards.map((card) => {
          const paste = byCard.get(card.id);
          return (
            <article className="panel" key={card.id}>
              <p className="kicker">{card.lane}</p>
              <h2>
                <a href={`/cards/${card.id}`}>{card.title}</a>
              </h2>
              <p>{card.prompt}</p>
              <WordList words={parseRequiredWords(card.requiredWords)} missing={paste?.filing ? paste.filing.missing.split(",").map((part) => part.trim()).filter(Boolean) : []} />
              <p>
                {paste ? (
                  <MissingLine missing={paste.filing?.missing} line={paste.filing?.line} />
                ) : (
                  <span className="muted">Not pasted yet</span>
                )}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
