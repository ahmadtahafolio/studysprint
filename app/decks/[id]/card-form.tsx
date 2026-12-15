"use client";
import { useActionState } from "react";
import { addCard } from "@/app/actions";

export function CardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState(addCard.bind(null, deckId), null);
  return (
    <form action={action} className="space-y-2 my-4">
      <input name="front" placeholder="Front (question)" className="w-full border rounded p-2" />
      <input name="back" placeholder="Back (answer)" className="w-full border rounded p-2" />
      <button disabled={pending} className="bg-indigo-600 text-white rounded px-4 py-2">Save card</button>
      {state?.error && <p role="alert" className="text-red-600">{state.error}</p>}
    </form>
  );
}
