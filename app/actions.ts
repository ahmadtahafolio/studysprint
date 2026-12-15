"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { saveAnswer } from "@/lib/answer";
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

export async function answerCard(cardId: string, startBox: number, correct: boolean) {
  return saveAnswer(startBox, correct, async (box) => {
    const { data, error } = await db().from("cards").update({ box }).eq("id", cardId).select("id");
    return !error && data.length > 0;
  });
}
