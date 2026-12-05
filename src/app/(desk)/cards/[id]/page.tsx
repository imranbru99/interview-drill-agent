import { notFound } from "next/navigation";
import { DrillFace, Flash, WordList } from "@/components/bits";
import { PasteForm } from "@/components/paste-form";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { parseRequiredWords, splitMissing } from "@/lib/words";
import { savePaste } from "@/server/card-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Card" };

export default async function CardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const card = await prisma.card.findUnique({ where: { id } });
  if (!card || !card.active) notFound();
  const paste = await prisma.paste.findUnique({
    where: { userId_cardId: { userId: user.id, cardId: card.id } },
    include: { filing: true },
  });
  const words = parseRequiredWords(card.requiredWords);
  const missing = paste?.filing ? splitMissing(paste.filing.missing) : [];

  return (
    <div className="stack">
      <Flash saved={query.saved} note="Paste saved. DRILL files it when the next due job runs." />
      <DrillFace lane={card.lane} prompt={card.prompt} line={paste?.filing?.line} />
      <section className="panel">
        <h2>{card.title}</h2>
        <p>Required words</p>
        <WordList words={words} missing={missing} />
        {paste?.filing ? (
          <p>
            Last filing {formatWhen(paste.filing.filedAt)}: {paste.filing.line}
          </p>
        ) : (
          <p className="muted">No filing yet. A coach runs DRILL from the jobs page, or the desk runs npm run jobs.</p>
        )}
        {paste ? (
          <>
            <h3>Current paste</h3>
            <pre className="paste-block">{paste.body}</pre>
          </>
        ) : null}
        <PasteForm action={savePaste} cardId={card.id} body={paste?.body} />
      </section>
    </div>
  );
}
