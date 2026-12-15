"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";

export async function createDeck(_prev: { error?: string } | null, form: FormData) {
  const r = validateDeckName(String(form.get("name") ?? ""));
  if (!r.ok) return { error: r.error };
  const { error } = await db().from("decks").insert({ name: r.value });
  if (error) return { error: "Could not save deck" };
  redirect("/");
}
