import { db } from "@/lib/supabase";
import { sortForStudy } from "@/lib/leitner";
import { Study } from "./study";

export const dynamic = "force-dynamic";

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await db().from("cards").select("id,front,back,box,created_at").eq("deck_id", id);
  return <Study deckId={id} cards={sortForStudy(data ?? [])} />;
}
