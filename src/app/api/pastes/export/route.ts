import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.all");
  if (!all && !can(user, "pastes.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const pastes = await prisma.paste.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true, card: true, filing: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "learner_email", "lane", "title", "prompt", "required_words", "body", "filing", "created_at"],
    ...pastes.map((paste) => [
      paste.id,
      paste.user.email,
      paste.card.lane,
      paste.card.title,
      paste.card.prompt,
      paste.card.requiredWords,
      paste.body,
      paste.filing?.line || "",
      paste.createdAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="drill-card-pastes.csv"',
    },
  });
}
