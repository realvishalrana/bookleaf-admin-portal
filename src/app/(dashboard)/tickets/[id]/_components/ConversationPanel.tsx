"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { TicketMessage } from "@/types/ticket";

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
    <Card>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Conversation</h3>
        <Button
          variant="link"
          type="button"
          onClick={onSummarise}
          disabled={summarising}
        >
          {summarising
            ? "Summarising…"
            : summary
              ? "Re-summarise"
              : "Summarise thread"}
        </Button>
      </div>
      {summary && (
        <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
            AI Summary
          </p>
          <p className="whitespace-pre-wrap text-sm text-blue-900">{summary}</p>
        </div>
      )}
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
              {m.isFromAdmin ? "Support" : "Author"} ·{" "}
              {new Date(m.createdAt).toLocaleString()}
            </p>
            <p className="mt-1 whitespace-pre-wrap">{m.body}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
