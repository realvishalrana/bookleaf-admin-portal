"use client";

/** Admin ticket queue page — thin shell over useTicketQueue and TicketFilters. */

import Link from "next/link";
import { useTicketQueue } from "@/hooks/useTicketQueue";
import { TicketFilters } from "./_components/TicketFilters";
import { StatusBadge } from "@/components/StatusBadge";
import { PriorityBadge } from "@/components/PriorityBadge";
import { Pagination } from "@/components/Pagination";

function daysOpen(createdAt: string): number {
  return Math.floor(
    (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );
}

export default function AdminTicketsPage() {
  const {
    tickets, loading, error,
    filters, search, page, pagination,
    setStatus, setCategory, setPriority, setSort, setSearch, setPage,
  } = useTicketQueue();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Ticket Queue</h2>

      <div className="mt-4 rounded-xl border bg-white p-4">
        <TicketFilters
          filters={filters}
          search={search}
          setStatus={setStatus}
          setCategory={setCategory}
          setPriority={setPriority}
          setSort={setSort}
          onSearch={setSearch}
        />
      </div>

      {error && (
        <p className="mt-3 rounded-md bg-red-50 px-4 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading && <p className="mt-6 text-sm text-slate-500">Loading…</p>}

      {!loading && (
        <div className="mt-6 overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-600">Priority</th>
                <th className="px-4 py-3 font-medium text-slate-600">Subject</th>
                <th className="px-4 py-3 font-medium text-slate-600">Author</th>
                <th className="px-4 py-3 font-medium text-slate-600">Book</th>
                <th className="px-4 py-3 font-medium text-slate-600">Category</th>
                <th className="px-4 py-3 font-medium text-slate-600">Status</th>
                <th className="px-4 py-3 font-medium text-slate-600">Age</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                    No tickets match the current filters.
                  </td>
                </tr>
              )}
              {tickets.map((t) => (
                <tr
                  key={t.id}
                  className={`border-b last:border-0 ${
                    t.priority === "CRITICAL" || t.priority === "HIGH"
                      ? "bg-amber-50/50"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <PriorityBadge priority={t.priority} />
                  </td>
                  <td className="max-w-xs px-4 py-3 font-medium">
                    <Link href={`/tickets/${t.id}`} className="text-indigo-700 hover:underline">
                      {t.subject}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{t.author.name}</td>
                  <td className="px-4 py-3 text-slate-500">{t.book?.title ?? "General"}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {t.categoryLabel ?? "—"}
                    {t.aiLastError && (
                      <span className="mt-1 block text-amber-600">AI offline</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-4 py-3 text-slate-500">{daysOpen(t.createdAt)}d</td>
                </tr>
              ))}
            </tbody>
          </table>

          {pagination && pagination.totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={pagination.totalPages}
              onPrev={() => setPage(page - 1)}
              onNext={() => setPage(page + 1)}
            />
          )}
        </div>
      )}

      {pagination && (
        <p className="mt-2 text-xs text-slate-400 text-right">
          {pagination.total} ticket{pagination.total !== 1 ? "s" : ""} total
        </p>
      )}
    </div>
  );
}
