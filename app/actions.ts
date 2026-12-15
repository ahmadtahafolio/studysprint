"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { saveAnswer } from "@/lib/answer";
import { CARD_DELETE_ERROR, DECK_DELETE_ERROR, tryDelete } from "@/lib/delete";
import { saveCardEdit, saveDeckName, type EditResult } from "@/lib/edit";
import { validateDeckName, validateCard } from "@/lib/validation";

export async function createDeck(_prev: { error?: string } | null, form: FormData) {
  const r = validateDeckName(String(form.get("name") ?? ""));
  if (!r.ok) return { error: r.error };
  const { error } = await db().from("decks").insert({ name: r.value });
  if (error) return { error: "Could not save deck" };
  redirect("/");
}

export async function addCard(deckId: string, _prev: { error?: string } | null, form: FormData) {
  const r = validateCard({ front: String(form.get("front") ?? ""), back: String(form.get("back") ?? "") });
  if (!r.ok) return { error: r.error };
  const { error } = await db().from("cards").insert({ deck_id: deckId, ...r.value });
  if (error) return { error: "Could not save card" };
  revalidatePath(`/decks/${deckId}`);
  return null;
}

export async function renameDeck(deckId: string, name: string): Promise<EditResult> {
  const result = await saveDeckName(String(name ?? ""), async (value) => {
    const { data, error } = await db().from("decks").update({ name: value }).eq("id", deckId).select("id");
    return !error && data.length > 0;
  });
  if (!result.error) revalidatePath(`/decks/${deckId}`);
  return result;
}

export async function updateCard(
  deckId: string,
  cardId: string,
  input: { front: string; back: string },
): Promise<EditResult> {
  const card = { front: String(input?.front ?? ""), back: String(input?.back ?? "") };
  const result = await saveCardEdit(card, async (value) => {
    const { data, error } = await db().from("cards").update(value).eq("id", cardId).eq("deck_id", deckId).select("id");
    return !error && data.length > 0;
  });
  if (!result.error) revalidatePath(`/decks/${deckId}`);
  return result;
}

// The database deletes the deck's cards with it (on delete cascade).
export async function deleteDeck(deckId: string) {
  return tryDelete(() => db().from("decks").delete().eq("id", deckId), DECK_DELETE_ERROR);
}

export async function deleteCard(deckId: string, cardId: string) {
  const remove = () => db().from("cards").delete().eq("id", cardId).eq("deck_id", deckId);
  const result = await tryDelete(remove, CARD_DELETE_ERROR);
  if (!result.error) revalidatePath(`/decks/${deckId}`);
  return result;
}

export async function answerCard(cardId: string, startBox: number, correct: boolean) {
  return saveAnswer(startBox, correct, async (box) => {
    const { data, error } = await db().from("cards").update({ box }).eq("id", cardId).select("id");
    return !error && data.length > 0;
  });
}
