"use client";

/** Admin ticket detail — thin shell over useTicketDetail and panel components. */

import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useTicketDetail } from "@/hooks/useTicketDetail";
import { LoadingState } from "@/components/LoadingState";
import { TicketMetaPanel } from "./_components/TicketMetaPanel";
import { SimilarTicketsPanel } from "./_components/SimilarTicketsPanel";
import { InternalNotesPanel } from "./_components/InternalNotesPanel";
import { OriginalQueryCard } from "./_components/OriginalQueryCard";
import { ConversationPanel } from "./_components/ConversationPanel";
import { ReplyDraftForm } from "./_components/ReplyDraftForm";

export default function AdminTicketDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const me = useAuthUser();
  const {
    ticket,
    admins,
    similarTickets,
    loading,
    saving,
    regenerating,
    summarising,
    draft,
    note,
    draftError,
    summary,
    summaryError,
    setDraft,
    setNote,
    patchTicket,
    sendReply,
    addNote,
    summariseThread,
    regenerateDraft,
    clearDraftError,
  } = useTicketDetail(id);

  if (loading) return <LoadingState />;
  if (!ticket) return <p>Not found</p>;

  return (
    <div>
      <Link href="/tickets" className="text-sm text-indigo-600 hover:underline">
        ← Queue
      </Link>
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <TicketMetaPanel
            ticket={ticket}
            admins={admins}
            me={me}
            saving={saving}
            onPatch={patchTicket}
          />
          <SimilarTicketsPanel tickets={similarTickets} />
          <InternalNotesPanel
            notes={ticket.notes}
            note={note}
            onNoteChange={setNote}
            onSubmit={addNote}
          />
        </div>
        <div className="space-y-4 lg:col-span-2">
          <OriginalQueryCard description={ticket.description} />
          <ConversationPanel
            messages={ticket.messages}
            summary={summary}
            summaryError={summaryError}
            summarising={summarising}
            onSummarise={summariseThread}
          />
          <ReplyDraftForm
            draft={draft}
            draftError={draftError}
            saving={saving}
            regenerating={regenerating}
            onDraftChange={setDraft}
            onSubmit={sendReply}
            onRegenerate={regenerateDraft}
            onClearDraftError={clearDraftError}
          />
        </div>
      </div>
    </div>
  );
}
