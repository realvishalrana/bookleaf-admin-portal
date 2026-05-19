import Link from "next/link";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { daysOpen } from "@/lib/dates";
import type { QueueTicket } from "@/types/ticket";

interface Props {
  ticket: QueueTicket;
}

export function TicketTableRow({ ticket }: Props) {
  const highlight =
    ticket.priority === "CRITICAL" || ticket.priority === "HIGH";

  return (
    <tr
      className={`border-b last:border-0 ${
        highlight ? "bg-amber-50/50" : ""
      }`}
    >
      <td className="px-4 py-3">
        <PriorityBadge priority={ticket.priority} />
      </td>
      <td className="max-w-xs px-4 py-3 font-medium">
        <Link
          href={`/tickets/${ticket.id}`}
          className="text-indigo-700 hover:underline"
        >
          {ticket.subject}
        </Link>
      </td>
      <td className="px-4 py-3 text-slate-700">{ticket.author.name}</td>
      <td className="px-4 py-3 text-slate-500">{ticket.book?.title ?? "General"}</td>
      <td className="px-4 py-3 text-xs text-slate-600">
        {ticket.categoryLabel ?? "—"}
        {ticket.aiLastError && (
          <span className="mt-1 block text-amber-600">AI offline</span>
        )}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={ticket.status} />
      </td>
      <td className="px-4 py-3 text-slate-500">{daysOpen(ticket.createdAt)}d</td>
    </tr>
  );
}
