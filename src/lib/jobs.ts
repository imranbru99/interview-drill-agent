import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fileDrills, parseDrillPayload } from "@/lib/drill";

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== "DRILL") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseDrillPayload(payload);
  const line = await fileDrills(parsed.pasteId);
  await writeAudit(actorId, "drill.file", "DrillFiling", parsed.pasteId ?? null, `DRILL filed ${line}`.slice(0, 500));
  return line;
}

export async function enqueueDrill(pasteId: string | undefined, createdById: string | null) {
  const pending = await prisma.job.findMany({
    where: { type: "DRILL", status: "pending" },
    select: { id: true, payload: true },
  });
  const wanted = pasteId || "";
  const duplicate = pending.some((job) => {
    try {
      const parsed = JSON.parse(job.payload) as { pasteId?: string };
      return (parsed.pasteId || "") === wanted;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: "DRILL",
      payload: JSON.stringify(pasteId ? { pasteId } : {}),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
