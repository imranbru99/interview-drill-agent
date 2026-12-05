import { CardForm } from "@/components/card-form";
import { saveCard } from "@/server/card-actions";

export const metadata = { title: "New card" };

export default function NewCardPage() {
  return (
    <article>
      <p className="kicker">Cards</p>
      <h1>Add a card</h1>
      <p>Write a prompt and the whole words the paste must contain. Learners see the list before they paste.</p>
      <CardForm action={saveCard} />
    </article>
  );
}
