"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

export function CardForm({
  action,
  card,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  card?: { id: string; lane: string; title: string; prompt: string; requiredWords: string; active: boolean };
}) {
  return (
    <StateForm action={action} submit={card ? "Save card" : "Add card"}>
      {card ? <input type="hidden" name="id" value={card.id} /> : null}
      <label className="field">
        <span>Lane</span>
        <input name="lane" defaultValue={card?.lane || ""} required maxLength={40} />
      </label>
      <label className="field">
        <span>Title</span>
        <input name="title" defaultValue={card?.title || ""} required maxLength={120} />
      </label>
      <label className="field">
        <span>Prompt</span>
        <textarea name="prompt" defaultValue={card?.prompt || ""} required maxLength={500} />
      </label>
      <label className="field">
        <span>Required whole words</span>
        <input name="requiredWords" defaultValue={card?.requiredWords || ""} required maxLength={200} placeholder="function, return" />
      </label>
      <p className="muted small">Separate words with commas. Each word must stand alone in the paste. This card is not a compiler.</p>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={card ? card.active : true} />
        <span>Open for pastes</span>
      </label>
    </StateForm>
  );
}
