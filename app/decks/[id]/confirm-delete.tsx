"use client";
import { useState } from "react";

type Props = {
  question: string;
  deleteError: string;
  remove: () => Promise<{ error?: string }>;
  onDeleted: () => void;
  onCancel: () => void;
};

export function ConfirmDelete({ question, deleteError, remove, onDeleted, onCancel }: Props) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string>();

  async function confirm() {
    setDeleting(true);
    setError(undefined);
    // The call itself rejects when the connection is lost.
    const result = await remove().catch(() => ({ error: deleteError }));
    if (!result.error) return onDeleted();
    setDeleting(false);
    setError(result.error);
  }

  return (
    <div role="group" aria-label={question} className="space-y-2 mt-2">
      <p className="font-bold break-words">{question}</p>
      <div className="flex gap-2">
        <button disabled={deleting} onClick={confirm} className="bg-red-600 text-white rounded px-4 py-2 disabled:opacity-50">Delete</button>
        <button autoFocus disabled={deleting} onClick={onCancel} className="border rounded px-4 py-2 disabled:opacity-50">Cancel</button>
      </div>
      {error && <p role="alert" className="text-red-600">{error}</p>}
    </div>
  );
}
