export const MAX_BOX = 5;

export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : 1;
}

export function sortForStudy<T extends { box: number; created_at: string }>(cards: T[]): T[] {
  return [...cards].sort((a, b) => a.box - b.box || a.created_at.localeCompare(b.created_at));
}
