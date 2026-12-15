"use client";
import { useState, type FormEvent } from "react";
import type { EditResult } from "@/lib/edit";

type Props<T> = {
  initial: T;
  labels: Record<keyof T, string>;
  saveError: string;
  save: (values: T) => Promise<EditResult>;
  onClose: () => void;
};

// Inputs are controlled so the typed text stays in the form when a save fails.
export function EditForm<T extends Record<string, string>>({ initial, labels, saveError, save, onClose }: Props<T>) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(undefined);
    // The call itself rejects when the connection is lost.
    const result = await save(values).catch(() => ({ error: saveError }));
    setSaving(false);
    if (result.error) return setError(result.error);
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      {Object.keys(initial).map((key, i) => (
        <input
          key={key}
          aria-label={labels[key]}
          autoFocus={i === 0}
          value={values[key]}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          className="w-full border rounded p-2 text-base font-normal"
        />
      ))}
      <div className="flex gap-2">
        <button disabled={saving} className="bg-indigo-600 text-white rounded px-4 py-2 disabled:opacity-50">Save</button>
        <button type="button" disabled={saving} onClick={onClose} className="border rounded px-4 py-2 disabled:opacity-50">Cancel</button>
      </div>
      {error && <p role="alert" className="text-red-600">{error}</p>}
    </form>
  );
}
