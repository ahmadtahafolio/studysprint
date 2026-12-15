import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: decks } = await db().from("decks").select("id,name").order("created_at", { ascending: false });
  return (
    <main>
      <DeckForm />
      <ul className="space-y-2">
        {(decks ?? []).map((d) => (
          <li key={d.id} className="border border-stone-200 rounded-xl p-3 bg-white shadow-sm"><a href={`/decks/${d.id}`} className="block">{d.name}</a></li>
        ))}
        {!decks?.length && <li className="text-stone-500">No decks yet.</li>}
      </ul>
    </main>
  );
}
