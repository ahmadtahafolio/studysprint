"use client";
import { useActionState } from "react";
import { createDeck } from "./actions";

export function DeckForm() {
  const [state, action, pending] = useActionState(createDeck, null);
  return (
    <form action={action} className="flex gap-2 my-4">
      <input name="name" placeholder="New deck name" className="flex-1 border rounded p-2" />
      <button disabled={pending} className="bg-indigo-600 text-white rounded px-4">Create</button>
      {state?.error && <p role="alert" className="text-red-600">{state.error}</p>}
    </form>
  );
}
