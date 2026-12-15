export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function validateDeckName(name: string): Result<string> {
  const v = (name ?? "").trim();
  if (!v) return { ok: false, error: "Name is required" };
  if (v.length > 80) return { ok: false, error: "Name must be 80 characters or fewer" };
  return { ok: true, value: v };
}

export function validateCard(input: { front: string; back: string }): Result<{ front: string; back: string }> {
  const front = (input.front ?? "").trim();
  const back = (input.back ?? "").trim();
  if (!front) return { ok: false, error: "Front is required" };
  if (front.length > 200) return { ok: false, error: "Front must be 200 characters or fewer" };
  if (!back) return { ok: false, error: "Back is required" };
  if (back.length > 200) return { ok: false, error: "Back must be 200 characters or fewer" };
  return { ok: true, value: { front, back } };
}
