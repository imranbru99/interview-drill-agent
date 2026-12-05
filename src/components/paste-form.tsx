"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

export function PasteForm({
  action,
  cardId,
  body,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  cardId: string;
  body?: string;
}) {
  return (
    <StateForm action={action} submit={body ? "Update paste" : "File this paste"}>
      <input type="hidden" name="cardId" value={cardId} />
      <label className="field">
        <span>Answer</span>
        <textarea name="body" className="mono" defaultValue={body || ""} required maxLength={8000} />
      </label>
      <p className="muted small">
        The desk stores this text and later files required words that are missing. It does not compile, run, or grade the paste.
      </p>
    </StateForm>
  );
}
