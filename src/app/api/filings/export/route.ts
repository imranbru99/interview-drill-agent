import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.all") || can(user, "filings.read");
  if (!all && !can(user, "pastes.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const filings = await prisma.drillFiling.findMany({
    where: all ? {} : { paste: { userId: user.id } },
    include: { paste: { include: { user: true, card: true } } },
    orderBy: { filedAt: "asc" },
  });
  const rows = [
    ["id", "learner_email", "title", "missing", "line", "filed_at"],
    ...filings.map((filing) => [
      filing.id,
      filing.paste.user.email,
      filing.paste.card.title,
      filing.missing,
      filing.line,
      filing.filedAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="drill-card-filings.csv"',
    },
  });
}
