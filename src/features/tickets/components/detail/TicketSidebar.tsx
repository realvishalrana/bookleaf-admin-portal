import { Card } from "@/components/ui/Card";
import type { SimilarTicket, TicketDetail } from "@/types/ticket";
import { TicketMetadataForm } from "./TicketMetadataForm";
import { SimilarTicketsPanel } from "./SimilarTicketsPanel";
import { InternalNotesPanel } from "./InternalNotesPanel";
import type { AdminSummary } from "@/services/tickets.service";
import { FormEvent } from "react";

interface Props {
  ticket: TicketDetail;
  admins: AdminSummary[];
  currentAdminId?: string;
  attachmentUrl: string | null;
  similarTickets: SimilarTicket[];
  note: string;
  saving: boolean;
  onPatch: (data: Record<string, unknown>) => void;
  onNoteChange: (v: string) => void;
  onAddNote: (e: FormEvent) => void;
}

export function TicketSidebar({
  ticket,
  admins,
  currentAdminId,
  attachmentUrl,
  similarTickets,
  note,
  saving,
  onPatch,
  onNoteChange,
  onAddNote,
}: Props) {
  return (
    <div className="space-y-4 lg:col-span-1">
      <Card>
        <h2 className="font-bold">{ticket.subject}</h2>
        <p className="mt-2 text-sm text-slate-600">
          {ticket.author.name} · {ticket.author.email}
        </p>
        <p className="mt-1 text-sm">Book: {ticket.book?.title ?? "General"}</p>
        {attachmentUrl && (
          <div className="mt-3">
            <p className="text-xs font-medium text-slate-500">Attachment</p>
            <a href={attachmentUrl} target="_blank" rel="noopener noreferrer">
              <img
                src={attachmentUrl}
                alt="Ticket attachment"
                className="mt-1 w-full rounded-lg border border-slate-200 object-contain"
              />
            </a>
          </div>
        )}
        {ticket.aiLastError && (
          <p className="mt-2 text-xs text-amber-600">{ticket.aiLastError}</p>
        )}
        <TicketMetadataForm
          ticket={ticket}
          admins={admins}
          currentAdminId={currentAdminId}
          saving={saving}
          onPatch={onPatch}
        />
      </Card>
      <SimilarTicketsPanel tickets={similarTickets} />
      <InternalNotesPanel
        notes={ticket.notes}
        note={note}
        onNoteChange={onNoteChange}
        onSubmit={onAddNote}
      />
    </div>
  );
}
