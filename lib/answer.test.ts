import { describe, it, expect, vi } from "vitest";
import { saveAnswer, SAVE_ERROR } from "./answer";

const savedOk = () => vi.fn(async (_box: number) => true);

describe("saveAnswer", () => {
  it("saves box 3 when a box-2 card is correct", async () => {
    const save = savedOk();
    expect(await saveAnswer(2, true, save)).toEqual({});
    expect(save).toHaveBeenCalledExactlyOnceWith(3);
  });

  it("saves box 1 when a box-4 card is wrong", async () => {
    const save = savedOk();
    expect(await saveAnswer(4, false, save)).toEqual({});
    expect(save).toHaveBeenCalledExactlyOnceWith(1);
  });

  it("does not move a card up twice when the same answer is retried", async () => {
    let stored = 2;
    const save = async (box: number) => {
      stored = box;
      return true;
    };
    await saveAnswer(2, true, save);
    await saveAnswer(2, true, save);
    expect(stored).toBe(3);
  });

  it("returns an error when nothing was saved", async () => {
    expect(await saveAnswer(2, true, async () => false)).toEqual({ error: SAVE_ERROR });
  });

  it("returns an error when saving throws", async () => {
    const save = async () => {
      throw new Error("network down");
    };
    expect(await saveAnswer(2, true, save)).toEqual({ error: SAVE_ERROR });
  });

  it.each([0, 6, -1, 2.5, NaN, "2", null])("rejects starting box %s without saving", async (box) => {
    const save = savedOk();
    expect(await saveAnswer(box as number, true, save)).toEqual({ error: SAVE_ERROR });
    expect(save).not.toHaveBeenCalled();
  });

  it("uses the message from the PRD", () => {
    expect(SAVE_ERROR).toBe("Could not save answer. Try again.");
  });
});
