"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteDeck, renameDeck } from "@/app/actions";
import { DECK_DELETE_ERROR, deckDeleteQuestion } from "@/lib/delete";
import { DECK_SAVE_ERROR } from "@/lib/edit";
import { ConfirmDelete } from "./confirm-delete";
import { EditForm } from "./edit-form";

type Props = { deck: { id: string; name: string }; cardCount: number };

export function DeckTitle({ deck, cardCount }: Props) {
  const router = useRouter();
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");
  const close = () => setMode("view");
  if (mode === "edit") {
    return (
      <div className="mt-4">
        <EditForm
          initial={{ name: deck.name }}
          labels={{ name: "Deck name" }}
          saveError={DECK_SAVE_ERROR}
          save={({ name }) => renameDeck(deck.id, name)}
          onClose={close}
        />
      </div>
    );
  }
  return (
    <div className="mt-4">
      <div className="flex items-start justify-between gap-2">
        <h1 className="text-2xl font-bold min-w-0 break-words">{deck.name}</h1>
        {mode === "view" && (
          <div className="flex gap-2 shrink-0">
            <button aria-label="Edit deck name" onClick={() => setMode("edit")} className="text-indigo-600 underline p-1">Edit</button>
            <button aria-label="Delete deck" onClick={() => setMode("delete")} className="text-red-600 underline p-1">Delete</button>
          </div>
        )}
      </div>
      {mode === "delete" && (
        <ConfirmDelete
          question={deckDeleteQuestion(deck.name, cardCount)}
          deleteError={DECK_DELETE_ERROR}
          remove={() => deleteDeck(deck.id)}
          onDeleted={() => router.replace("/")}
          onCancel={close}
        />
      )}
    </div>
  );
}
