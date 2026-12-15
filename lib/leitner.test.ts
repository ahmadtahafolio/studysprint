import { describe, it, expect } from "vitest";
import { nextBox, sortForStudy } from "./leitner";

describe("nextBox", () => {
  it("moves a box-2 card to box 3 when correct", () => expect(nextBox(2, true)).toBe(3));
  it("keeps a box-5 card in box 5 when correct", () => expect(nextBox(5, true)).toBe(5));
  it("sends a box-4 card to box 1 when wrong", () => expect(nextBox(4, false)).toBe(1));
});

describe("sortForStudy", () => {
  const c = (id: string, box: number, created_at: string) => ({ id, box, created_at });
  it("puts the box-1 card first for boxes 3,1,2", () => {
    const out = sortForStudy([c("a", 3, "2026-01-01"), c("b", 1, "2026-01-02"), c("c", 2, "2026-01-03")]);
    expect(out.map((x) => x.id)).toEqual(["b", "c", "a"]);
  });
  it("breaks ties by oldest first", () => {
    const out = sortForStudy([c("new", 1, "2026-02-01"), c("old", 1, "2026-01-01")]);
    expect(out.map((x) => x.id)).toEqual(["old", "new"]);
  });
});
