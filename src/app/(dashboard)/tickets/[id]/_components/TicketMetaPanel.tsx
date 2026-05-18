"use client";

import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
} from "@/constants/ticket";
import { getApiBaseUrl } from "@/lib/api";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import type { AdminOption } from "@/hooks/useTicketDetail";
import type { StoredUser } from "@/lib/auth";
import type { TicketDetail } from "@/types/ticket";

interface Props {
  ticket: TicketDetail;
  admins: AdminOption[];
  me: StoredUser | null;
  saving: boolean;
  onPatch: (data: Record<string, unknown>) => void;
}

const FIELD_SELECT_CLASS =
  "w-full rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400";

export function TicketMetaPanel({ ticket, admins, me, saving, onPatch }: Props) {
  const apiBase = getApiBaseUrl();

  return (
    <Card>
      <h2 className="font-bold">{ticket.subject}</h2>
      <p className="mt-2 text-sm text-slate-600">
        {ticket.author.name} · {ticket.author.email}
      </p>
      <p className="mt-1 text-sm">Book: {ticket.book?.title ?? "General"}</p>
      {ticket.attachmentUrl && (
        <div className="mt-3">
          <p className="text-xs font-medium text-slate-500">Attachment</p>
          <a
            href={`${apiBase}${ticket.attachmentUrl}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={`${apiBase}${ticket.attachmentUrl}`}
              alt="Ticket attachment"
              className="mt-1 w-full rounded-lg border border-slate-200 object-contain"
            />
          </a>
        </div>
      )}
      {ticket.aiLastError && (
        <p className="mt-2 text-xs text-amber-600">{ticket.aiLastError}</p>
      )}
      <div className="mt-4 space-y-3">
        <label className="block text-xs font-medium text-slate-500">Status</label>
        <Select
          value={ticket.status}
          onChange={(status) => onPatch({ status })}
          options={TICKET_STATUSES.map((s) => ({
            value: s.value,
            label: s.label,
          }))}
          disabled={saving}
          className={FIELD_SELECT_CLASS}
          aria-label="Ticket status"
        />
        <label className="block text-xs font-medium text-slate-500">
          Category {ticket.aiCategory && `(AI: ${ticket.aiCategory})`}
        </label>
        <Select
          value={ticket.adminCategory ?? ticket.category ?? ""}
          onChange={(adminCategory) => onPatch({ adminCategory })}
          options={TICKET_CATEGORIES.map((c) => ({
            value: c.value,
            label: c.label,
          }))}
          className={FIELD_SELECT_CLASS}
          aria-label="Ticket category"
        />
        <label className="block text-xs font-medium text-slate-500">
          Priority {ticket.aiPriority && `(AI: ${ticket.aiPriority})`}
        </label>
        <Select
          value={ticket.adminPriority ?? ticket.priority ?? ""}
          onChange={(adminPriority) => onPatch({ adminPriority })}
          options={TICKET_PRIORITIES.map((p) => ({
            value: p.value,
            label: p.label,
          }))}
          className={FIELD_SELECT_CLASS}
          aria-label="Ticket priority"
        />
        <label className="block text-xs font-medium text-slate-500">
          Assigned to
        </label>
        <Select
          value={ticket.assignedAdmin?.id ?? me?.id ?? ""}
          onChange={(assignedAdminId) => onPatch({ assignedAdminId })}
          options={admins.map((a) => ({
            value: a.id,
            label: a.name ?? a.id,
          }))}
          className={FIELD_SELECT_CLASS}
          aria-label="Assigned admin"
        />
      </div>
    </Card>
  );
}
