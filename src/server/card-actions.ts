"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueDrill } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { parseRequiredWords } from "@/lib/words";
import { requirePermission } from "@/server/session";

export async function saveCard(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("cards.write");
  const id = String(formData.get("id") || "");
  const lane = cleanText(formData.get("lane"), 40);
  const title = cleanText(formData.get("title"), 120);
  const prompt = cleanText(formData.get("prompt"), 500);
  const requiredRaw = String(formData.get("requiredWords") || "").trim().slice(0, 200);
  const active = formData.get("active") === "on";
  const words = parseRequiredWords(requiredRaw);
  if (lane.length < 2) return { error: "Name the lane." };
  if (title.length < 2) return { error: "Name the card." };
  if (prompt.length < 8) return { error: "Write the prompt." };
  if (words.length < 1 || words.length > 8) return { error: "Enter 1 to 8 required whole words." };
  const requiredWords = words.join(", ");

  if (id) {
    const existing = await prisma.card.findUnique({ where: { id } });
    if (!existing) return { error: "That card is not on the desk." };
    await prisma.card.update({ where: { id }, data: { lane, title, prompt, requiredWords, active } });
    await writeAudit(actor.id, "card.update", "Card", id, `Updated ${title}. Required: ${requiredWords}.`);
    revalidatePath("/admin/cards");
    revalidatePath("/cards");
    revalidatePath(`/cards/${id}`);
    redirect(`/admin/cards/${id}?saved=1`);
  }

  const created = await prisma.card.create({
    data: { lane, title, prompt, requiredWords, active, authorId: actor.id },
  });
  await writeAudit(actor.id, "card.create", "Card", created.id, `Created ${title}. Required: ${requiredWords}.`);
  revalidatePath("/admin/cards");
  revalidatePath("/cards");
  redirect(`/admin/cards/${created.id}?saved=1`);
}

export async function savePaste(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("pastes.write.own");
  const cardId = String(formData.get("cardId") || "");
  const body = cleanText(formData.get("body"), 8000).replace(/\u0000/g, "");
  if (body.length < 1) return { error: "Paste an answer." };
  const card = await prisma.card.findUnique({ where: { id: cardId } });
  if (!card || !card.active) return { error: "That card is not open." };

  const paste = await prisma.paste.upsert({
    where: { userId_cardId: { userId: actor.id, cardId } },
    update: { body },
    create: { userId: actor.id, cardId, body },
  });
  await enqueueDrill(paste.id, actor.id);
  await writeAudit(actor.id, "paste.save", "Paste", paste.id, `Pasted an answer on ${card.title}.`);
  revalidatePath(`/cards/${cardId}`);
  revalidatePath("/pastes");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/pastes");
  redirect(`/cards/${cardId}?saved=1`);
}
