import { notFound } from "next/navigation";
import { db } from "@/lib/supabase";
import { countByBox } from "@/lib/boxes";
import { CardForm } from "./card-form";
import { CardItem } from "./card-item";
import { DeckTitle } from "./deck-title";

export const dynamic = "force-dynamic";

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: deck } = await db().from("decks").select("id,name").eq("id", id).maybeSingle();
  if (!deck) notFound();
  const { data: cards, error } = await db().from("cards").select("id,front,back,box").eq("deck_id", id).order("created_at");
  // Without the cards, the delete confirmation would wrongly describe the deck as empty.
  if (error) throw new Error("Could not load cards");
  return (
    <main>
      <DeckTitle deck={deck} cardCount={cards.length} />
      <a href={`/decks/${id}/study`} className="text-indigo-600 underline">Study this deck</a>
      {!!cards?.length && (
        <ul aria-label="Cards per box" className="grid grid-cols-5 gap-2 mt-4">
          {countByBox(cards).map((count, i) => (
            <li key={i} className="border border-stone-200 rounded-xl py-2 bg-white shadow-sm text-center">
              <span className="block text-sm text-stone-500">Box {i + 1}</span>
              <b>{count}</b>
            </li>
          ))}
        </ul>
      )}
      <CardForm deckId={id} />
      <ul className="space-y-2">
        {(cards ?? []).map((c) => (
          <CardItem key={c.id} deckId={id} card={c} />
        ))}
        {!cards?.length && <li className="text-stone-500">No cards yet.</li>}
      </ul>
    </main>
  );
}
