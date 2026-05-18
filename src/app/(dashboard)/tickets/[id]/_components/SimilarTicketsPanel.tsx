"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import type { SimilarTicket } from "@/types/ticket";

interface Props {
  tickets: SimilarTicket[];
}

export function SimilarTicketsPanel({ tickets }: Props) {
  if (tickets.length === 0) return null;

  return (
    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-orange-900">
          Similar open tickets
        </h3>
        <span className="rounded-full bg-orange-200 px-2 py-0.5 text-xs font-bold text-orange-900">
          {tickets.length}
        </span>
      </div>
      <p className="mt-1 text-xs text-orange-700">
        AI detected similar issues — may indicate a systemic problem.
      </p>
      <ul className="mt-3 space-y-2">
        {tickets.map((t) => (
          <li key={t.id}>
            <Link
              href={`/tickets/${t.id}`}
              className="block rounded-lg border border-orange-200 bg-white p-2 hover:border-orange-400"
            >
              <p className="truncate text-xs font-medium text-slate-800">
                {t.subject}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                {t.author.name} · <StatusBadge status={t.status} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
