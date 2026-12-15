"use client";
import { useState } from "react";
import { renameDeck } from "@/app/actions";
import { DECK_SAVE_ERROR } from "@/lib/edit";
import { EditForm } from "./edit-form";

export function DeckTitle({ deck }: { deck: { id: string; name: string } }) {
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <div className="mt-4">
        <EditForm
          initial={{ name: deck.name }}
          labels={{ name: "Deck name" }}
          saveError={DECK_SAVE_ERROR}
          save={({ name }) => renameDeck(deck.id, name)}
          onClose={() => setEditing(false)}
        />
      </div>
    );
  }
  return (
    <div className="flex items-start justify-between gap-2 mt-4">
      <h1 className="text-2xl font-bold min-w-0 break-words">{deck.name}</h1>
      <button aria-label="Edit deck name" onClick={() => setEditing(true)} className="text-indigo-600 underline p-1">Edit</button>
    </div>
  );
}
