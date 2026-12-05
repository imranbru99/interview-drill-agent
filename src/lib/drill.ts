import { prisma } from "@/lib/db";
import { drillEnabled } from "@/lib/settings";
import { DRILL_OFF_MESSAGE, filingLine, formatMissing, missingWords, parseRequiredWords } from "@/lib/words";

export function parseDrillPayload(payload: string): { pasteId?: string } {
  if (!payload.trim()) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error("DRILL payload must be JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("DRILL payload must be an object.");
  }
  const pasteId = (parsed as { pasteId?: unknown }).pasteId;
  if (pasteId == null || pasteId === "") return {};
  if (typeof pasteId !== "string" || pasteId.length > 80) {
    throw new Error("DRILL pasteId must be a string.");
  }
  return { pasteId };
}

export async function fileDrills(pasteId?: string) {
  const enabled = await drillEnabled();
  if (!enabled) return DRILL_OFF_MESSAGE;

  const pastes = await prisma.paste.findMany({
    where: pasteId ? { id: pasteId } : {},
    include: { card: true, user: true },
    orderBy: { createdAt: "asc" },
  });

  if (pasteId && pastes.length === 0) {
    throw new Error("That paste is not on the desk.");
  }

  const lines: string[] = [];
  for (const paste of pastes) {
    const required = parseRequiredWords(paste.card.requiredWords);
    const missing = missingWords(paste.body, required);
    const missingText = formatMissing(missing);
    const line = filingLine(missing);
    await prisma.drillFiling.upsert({
      where: { pasteId: paste.id },
      update: { missing: missingText, line, filedAt: new Date() },
      create: { pasteId: paste.id, missing: missingText, line },
    });
    if (paste.user.notifyOnDrill) {
      await prisma.notification.create({
        data: {
          userId: paste.userId,
          title: "Drill filed",
          body: `DRILL filed ${line} on “${paste.card.title}”. Drill Card compares whole words. It does not compile or run the paste.`,
        },
      });
    }
    lines.push(`${paste.card.title}: ${line}`);
  }

  if (lines.length === 0) return "DRILL found no pastes to file.";
  return lines.join("\n");
}
