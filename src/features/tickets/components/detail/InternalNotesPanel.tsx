import { FormEvent } from "react";
import { Card } from "@/components/ui/Card";
import { TextArea } from "@/components/ui/TextArea";
import type { TicketNote } from "@/types/ticket";

interface Props {
  notes: TicketNote[];
  note: string;
  onNoteChange: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function InternalNotesPanel({ notes, note, onNoteChange, onSubmit }: Props) {
  return (
    <Card variant="alert" title="Internal notes (not visible to author)">
      <ul className="space-y-2 text-sm">
        {notes.map((n) => (
          <li key={n.id} className="rounded bg-white p-2">
            <p className="text-xs text-slate-500">{n.adminName}</p>
            <p>{n.body}</p>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit} className="mt-3">
        <TextArea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          rows={2}
          placeholder="Add internal note…"
        />
        <button
          type="submit"
          className="mt-2 text-sm text-indigo-600 hover:underline"
        >
          Save note
        </button>
      </form>
    </Card>
  );
}
