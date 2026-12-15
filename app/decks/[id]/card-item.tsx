"use client";
import { useState } from "react";
import { deleteCard, updateCard } from "@/app/actions";
import { CARD_DELETE_ERROR } from "@/lib/delete";
import { CARD_SAVE_ERROR } from "@/lib/edit";
import { ConfirmDelete } from "./confirm-delete";
import { EditForm } from "./edit-form";

type Card = { id: string; front: string; back: string; box: number };

export function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");
  const close = () => setMode("view");
  return (
    <li className="border border-stone-200 rounded-xl p-3 bg-white shadow-sm">
      {mode === "edit" ? (
        <EditForm
          initial={{ front: card.front, back: card.back }}
          labels={{ front: "Front (question)", back: "Back (answer)" }}
          saveError={CARD_SAVE_ERROR}
          save={(values) => updateCard(deckId, card.id, values)}
          onClose={close}
        />
      ) : (
        <div className="flex items-start justify-between gap-2">
          <p className="min-w-0 break-words">
            <b>{card.front}</b> — {card.back} <span className="text-stone-500">(box {card.box})</span>
          </p>
          {mode === "view" && (
            <div className="flex gap-2 shrink-0">
              <button aria-label={`Edit card: ${card.front}`} onClick={() => setMode("edit")} className="text-indigo-600 underline p-1">Edit</button>
              <button aria-label={`Delete card: ${card.front}`} onClick={() => setMode("delete")} className="text-red-600 underline p-1">Delete</button>
            </div>
          )}
        </div>
      )}
      {mode === "delete" && (
        <ConfirmDelete
          question="Delete this card?"
          deleteError={CARD_DELETE_ERROR}
          remove={() => deleteCard(deckId, card.id)}
          onDeleted={close}
          onCancel={close}
        />
      )}
    </li>
  );
}
