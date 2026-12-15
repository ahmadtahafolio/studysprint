"use client";
import { useState } from "react";
import { answerCard } from "@/app/actions";
import { SAVE_ERROR } from "@/lib/answer";

type Card = { id: string; front: string; back: string; box: number };

export function Study({ cards, deckId }: { cards: Card[]; deckId: string }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  if (!cards.length) return <p className="mt-6">No cards yet — add some first. <a className="underline" href={`/decks/${deckId}`}>Back</a></p>;
  if (i >= cards.length) return <p className="mt-6">Session complete! <a className="underline" href={`/decks/${deckId}`}>Back to deck</a></p>;
  const c = cards[i];
  async function answer(ok: boolean) {
    setSaving(true);
    setError(undefined);
    // The call itself rejects when the connection is lost.
    const result = await answerCard(c.id, c.box, ok).catch(() => ({ error: SAVE_ERROR }));
    setSaving(false);
    if (result.error) return setError(result.error);
    setShown(false);
    setI(i + 1);
  }
  return (
    <div className="mt-6 space-y-4">
      <p className="text-stone-500">Card {i + 1} of {cards.length} · box {c.box}</p>
      <button onClick={() => setShown(true)} className="w-full min-h-64 border-2 border-indigo-200 rounded-2xl bg-white p-6 text-2xl shadow-md active:scale-[0.99] transition">
        {shown ? c.back : c.front}
      </button>
      {shown ? (
        <div className="flex gap-2">
          <button disabled={saving} onClick={() => answer(true)} className="flex-1 bg-green-600 text-white rounded p-3 disabled:opacity-50">Got it</button>
          <button disabled={saving} onClick={() => answer(false)} className="flex-1 bg-red-600 text-white rounded p-3 disabled:opacity-50">Missed it</button>
        </div>
      ) : <p className="text-stone-500">Tap the card to reveal the answer.</p>}
      {error && (
        <p role="alert" className="text-red-600">
          {error} <a className="underline" href={`/decks/${deckId}`}>Back to deck</a>
        </p>
      )}
    </div>
  );
}
