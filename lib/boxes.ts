import { MAX_BOX } from "./leitner";

export function countByBox(cards: { box: number }[]): number[] {
  const counts: number[] = Array(MAX_BOX).fill(0);
  for (const c of cards) if (c.box >= 1 && c.box <= MAX_BOX) counts[c.box - 1]++;
  return counts;
}
