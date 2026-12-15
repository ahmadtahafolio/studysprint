import { describe, it, expect } from "vitest";
import { validateDeckName, validateCard } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Name is required" });
  });
  it("rejects a name over 80 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({ ok: false, error: "Name must be 80 characters or fewer" });
  });
  it("accepts and trims a valid name", () => {
    expect(validateDeckName("  Spanish ")).toEqual({ ok: true, value: "Spanish" });
  });
});

describe("validateCard", () => {
  it("rejects an empty front", () => {
    expect(validateCard({ front: "", back: "x" })).toEqual({ ok: false, error: "Front is required" });
  });
  it("rejects an empty back", () => {
    expect(validateCard({ front: "x", back: " " })).toEqual({ ok: false, error: "Back is required" });
  });
  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "x", back: "a".repeat(201) })).toEqual({ ok: false, error: "Back must be 200 characters or fewer" });
  });
  it("accepts exactly 200 characters", () => {
    expect(validateCard({ front: "a".repeat(200), back: "b" }).ok).toBe(true);
  });
});
