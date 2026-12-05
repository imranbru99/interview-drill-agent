import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  if (!can(user, "cards.read") && !can(user, "export.all")) return new NextResponse("Forbidden.", { status: 403 });
  const cards = await prisma.card.findMany({
    include: { author: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "lane", "title", "prompt", "required_words", "active", "author_email"],
    ...cards.map((card) => [
      card.id,
      card.lane,
      card.title,
      card.prompt,
      card.requiredWords,
      card.active,
      card.author?.email || "",
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="drill-card-cards.csv"',
    },
  });
}
