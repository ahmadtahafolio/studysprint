import { describe, it, expect } from "vitest";
import { countByBox } from "./boxes";

describe("countByBox", () => {
  it("returns zeros for an empty deck", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });
  it("counts cards per box 1..5", () => {
    expect(countByBox([{ box: 1 }, { box: 1 }, { box: 3 }, { box: 5 }])).toEqual([2, 0, 1, 0, 1]);
  });
  it("ignores boxes outside 1..5", () => {
    expect(countByBox([{ box: 0 }, { box: 6 }, { box: 2 }])).toEqual([0, 1, 0, 0, 0]);
  });
});
