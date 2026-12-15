"use client";
import { useState } from "react";
import { updateCard } from "@/app/actions";
import { CARD_SAVE_ERROR } from "@/lib/edit";
import { EditForm } from "./edit-form";

type Card = { id: string; front: string; back: string; box: number };

export function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  const [editing, setEditing] = useState(false);
  return (
    <li className="border border-stone-200 rounded-xl p-3 bg-white shadow-sm">
      {editing ? (
        <EditForm
          initial={{ front: card.front, back: card.back }}
          labels={{ front: "Front (question)", back: "Back (answer)" }}
          saveError={CARD_SAVE_ERROR}
          save={(values) => updateCard(deckId, card.id, values)}
          onClose={() => setEditing(false)}
        />
      ) : (
        <div className="flex items-start justify-between gap-2">
          <p className="min-w-0 break-words">
            <b>{card.front}</b> — {card.back} <span className="text-stone-500">(box {card.box})</span>
          </p>
          <button aria-label={`Edit card: ${card.front}`} onClick={() => setEditing(true)} className="text-indigo-600 underline p-1">Edit</button>
        </div>
      )}
    </li>
  );
}
