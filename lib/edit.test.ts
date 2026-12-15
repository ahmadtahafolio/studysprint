import { describe, it, expect, vi } from "vitest";
import { saveCardEdit, saveDeckName, CARD_SAVE_ERROR, DECK_SAVE_ERROR } from "./edit";

const savedOk = () => vi.fn(async (_value: unknown) => true);
const notFound = async () => false;
const throws = async () => {
  throw new Error("network down");
};

describe("saveDeckName", () => {
  it("saves the trimmed name", async () => {
    const save = savedOk();
    expect(await saveDeckName("  French ", save)).toEqual({});
    expect(save).toHaveBeenCalledExactlyOnceWith("French");
  });

  it.each([
    ["   ", "Name is required"],
    ["a".repeat(81), "Name must be 80 characters or fewer"],
  ])("rejects an invalid name without saving", async (name, error) => {
    const save = savedOk();
    expect(await saveDeckName(name, save)).toEqual({ error });
    expect(save).not.toHaveBeenCalled();
  });

  it.each([notFound, throws])("returns an error when the save fails", async (save) => {
    expect(await saveDeckName("French", save)).toEqual({ error: DECK_SAVE_ERROR });
    expect(DECK_SAVE_ERROR).toBe("Could not save deck");
  });
});

describe("saveCardEdit", () => {
  it("saves only the trimmed front and back, so the box cannot change", async () => {
    const save = savedOk();
    const input = { front: " hola ", back: " hello ", box: 1 };
    expect(await saveCardEdit(input, save)).toEqual({});
    expect(save).toHaveBeenCalledExactlyOnceWith({ front: "hola", back: "hello" });
  });

  it("accepts exactly 200 characters", async () => {
    expect(await saveCardEdit({ front: "a".repeat(200), back: "b".repeat(200) }, savedOk())).toEqual({});
  });

  it.each([
    [{ front: " ", back: "x" }, "Front is required"],
    [{ front: "x", back: "" }, "Back is required"],
    [{ front: "a".repeat(201), back: "x" }, "Front must be 200 characters or fewer"],
    [{ front: "x", back: "a".repeat(201) }, "Back must be 200 characters or fewer"],
  ])("rejects an invalid card without saving", async (input, error) => {
    const save = savedOk();
    expect(await saveCardEdit(input, save)).toEqual({ error });
    expect(save).not.toHaveBeenCalled();
  });

  it.each([notFound, throws])("returns an error when the save fails", async (save) => {
    expect(await saveCardEdit({ front: "x", back: "y" }, save)).toEqual({ error: CARD_SAVE_ERROR });
    expect(CARD_SAVE_ERROR).toBe("Could not save card");
  });
});
