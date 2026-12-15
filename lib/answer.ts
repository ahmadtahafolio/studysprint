import { MAX_BOX, nextBox } from "./leitner";

export const SAVE_ERROR = "Could not save answer. Try again.";

// startBox is the card's box when the session started, so retrying the same answer is always safe.
// save returns false when no card was updated.
export async function saveAnswer(
  startBox: number,
  correct: boolean,
  save: (box: number) => Promise<boolean>,
): Promise<{ error?: string }> {
  if (!Number.isInteger(startBox) || startBox < 1 || startBox > MAX_BOX) return { error: SAVE_ERROR };
  try {
    return (await save(nextBox(startBox, correct))) ? {} : { error: SAVE_ERROR };
  } catch {
    return { error: SAVE_ERROR };
  }
}
