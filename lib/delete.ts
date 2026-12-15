export const DECK_DELETE_ERROR = "Could not delete deck";
export const CARD_DELETE_ERROR = "Could not delete card";

export function deckDeleteQuestion(name: string, cardCount: number): string {
  if (cardCount === 0) return `Delete ${name}?`;
  return `Delete ${name} and its ${cardCount} ${cardCount === 1 ? "card" : "cards"}?`;
}

// A row that is already gone counts as deleted, so a retry after a lost reply succeeds.
export async function tryDelete(
  remove: () => PromiseLike<{ error: unknown }>,
  message: string,
): Promise<{ error?: string }> {
  try {
    const { error } = await remove();
    return error ? { error: message } : {};
  } catch {
    return { error: message };
  }
}
