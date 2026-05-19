import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatDateTime } from "@/lib/dates";
import type { TicketMessage } from "@/types/ticket";
import { AiSummaryBlock } from "./AiSummaryBlock";

interface Props {
  messages: TicketMessage[];
  summary: string | null;
  summaryError: string | null;
  summarising: boolean;
  onSummarise: () => void;
}

export function ConversationPanel({
  messages,
  summary,
  summaryError,
  summarising,
  onSummarise,
}: Props) {
  return (
    <Card
      title="Conversation"
      headerAction={
        <Button
          type="button"
          variant="ghost"
          onClick={onSummarise}
          disabled={summarising}
        >
          {summarising ? "Summarising…" : summary ? "Re-summarise" : "Summarise thread"}
        </Button>
      }
    >
      {summary && <AiSummaryBlock summary={summary} />}
      {summaryError && (
        <p className="mt-2 text-xs text-red-600">{summaryError}</p>
      )}
      <ul className="mt-3 space-y-2">
        {messages.map((m) => (
          <li
            key={m.id}
            className={`rounded p-3 text-sm ${
              m.isFromAdmin ? "bg-indigo-50" : "bg-slate-50"
            }`}
          >
            <p className="text-xs text-slate-500">
              {m.isFromAdmin ? "Support" : "Author"} · {formatDateTime(m.createdAt)}
            </p>
            <p className="mt-1 whitespace-pre-wrap">{m.body}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
