"use client";

import { FormEvent } from "react";
import type { TicketNote } from "@/types/ticket";

interface Props {
  notes: TicketNote[];
  note: string;
  onNoteChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function InternalNotesPanel({ notes, note, onNoteChange, onSubmit }: Props) {
  return (
    <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4">
      <h3 className="text-sm font-semibold text-amber-900">
        Internal notes (not visible to author)
      </h3>
      <ul className="mt-2 space-y-2 text-sm">
        {notes.map((n) => (
          <li key={n.id} className="rounded bg-white p-2">
            <p className="text-xs text-slate-500">{n.adminName}</p>
            <p>{n.body}</p>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit} className="mt-3">
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          rows={2}
          className="w-full rounded border px-2 py-1 text-sm"
          placeholder="Add internal note…"
        />
        <button
          type="submit"
          className="mt-2 text-sm text-indigo-600 hover:underline"
        >
          Save note
        </button>
      </form>
    </div>
  );
}
