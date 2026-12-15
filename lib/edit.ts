import { validateCard, validateDeckName } from "./validation";

export const DECK_SAVE_ERROR = "Could not save deck";
export const CARD_SAVE_ERROR = "Could not save card";

export type EditResult = { error?: string };

// In both functions, save returns false when no row was updated.
export async function saveDeckName(name: string, save: (name: string) => Promise<boolean>): Promise<EditResult> {
  const r = validateDeckName(name);
  if (!r.ok) return { error: r.error };
  return trySave(() => save(r.value), DECK_SAVE_ERROR);
}

export async function saveCardEdit(
  input: { front: string; back: string },
  save: (card: { front: string; back: string }) => Promise<boolean>,
): Promise<EditResult> {
  const r = validateCard(input);
  if (!r.ok) return { error: r.error };
  return trySave(() => save(r.value), CARD_SAVE_ERROR);
}

async function trySave(save: () => Promise<boolean>, error: string): Promise<EditResult> {
  try {
    return (await save()) ? {} : { error };
  } catch {
    return { error };
  }
}
