import { describe, it, expect } from "vitest";
import { deckDeleteQuestion, tryDelete, CARD_DELETE_ERROR, DECK_DELETE_ERROR } from "./delete";

describe("deckDeleteQuestion", () => {
  it.each([
    [0, "Delete Spanish?"],
    [1, "Delete Spanish and its 1 card?"],
    [12, "Delete Spanish and its 12 cards?"],
  ])("asks about a deck with %i cards", (count, question) => {
    expect(deckDeleteQuestion("Spanish", count)).toBe(question);
  });
});

describe("tryDelete", () => {
  it("succeeds when the database reports no error, even if the row was already gone", async () => {
    expect(await tryDelete(async () => ({ error: null }), CARD_DELETE_ERROR)).toEqual({});
  });

  it("returns the message when the database reports an error", async () => {
    const remove = async () => ({ error: { message: "boom" } });
    expect(await tryDelete(remove, DECK_DELETE_ERROR)).toEqual({ error: "Could not delete deck" });
  });

  it("returns the message when deleting throws", async () => {
    const remove = async () => {
      throw new Error("network down");
    };
    expect(await tryDelete(remove, CARD_DELETE_ERROR)).toEqual({ error: "Could not delete card" });
  });
});
