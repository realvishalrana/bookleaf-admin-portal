"use client";

import Link from "next/link";
import { useAuthUser } from "@/hooks/useAuthUser";
import type { UseTicketDetailReturn } from "@/hooks/useTicketDetail";
import { Card } from "@/components/ui/Card";
import { TicketDetailLayout } from "./TicketDetailLayout";
import { TicketSidebar } from "./TicketSidebar";
import { ConversationPanel } from "./ConversationPanel";
import { ReplyDraftForm } from "./ReplyDraftForm";

type Props = UseTicketDetailReturn;

export function TicketDetailView(props: Props) {
  const me = useAuthUser();
  const { ticket } = props;

  if (!ticket) return null;

  return (
    <div>
      <Link href="/tickets" className="text-sm text-indigo-600 hover:underline">
        ← Queue
      </Link>
      <TicketDetailLayout
        sidebar={
          <TicketSidebar
            ticket={ticket}
            admins={props.admins}
            currentAdminId={me?.id}
            attachmentUrl={props.attachmentUrl}
            similarTickets={props.similarTickets}
            note={props.note}
            saving={props.saving}
            onPatch={props.patchTicket}
            onNoteChange={props.setNote}
            onAddNote={props.addNote}
          />
        }
        main={
          <>
            <Card title="Original query">
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                {ticket.description}
              </p>
            </Card>
            <ConversationPanel
              messages={ticket.messages}
              summary={props.summary}
              summaryError={props.summaryError}
              summarising={props.summarising}
              onSummarise={props.summariseThread}
            />
            <ReplyDraftForm
              draft={props.draft}
              draftError={props.draftError}
              saving={props.saving}
              regenerating={props.regenerating}
              onDraftChange={props.setDraft}
              onRegenerate={props.regenerateDraft}
              onClearDraftError={props.clearDraftError}
              onSubmit={props.sendReply}
            />
          </>
        }
      />
    </div>
  );
}
