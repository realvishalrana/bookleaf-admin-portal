import { Pagination } from "@/components/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import type { QueueTicket, PaginationMeta } from "@/types/ticket";
import { TicketTableRow } from "./TicketTableRow";

interface Props {
  tickets: QueueTicket[];
  page: number;
  pagination: PaginationMeta | null;
  onPageChange: (page: number) => void;
}

export function TicketTable({
  tickets,
  page,
  pagination,
  onPageChange,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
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
            <EmptyState
              message="No tickets match the current filters."
              colSpan={7}
            />
          )}
          {tickets.map((t) => (
            <TicketTableRow key={t.id} ticket={t} />
          ))}
        </tbody>
      </table>

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={pagination.totalPages}
          onPrev={() => onPageChange(page - 1)}
          onNext={() => onPageChange(page + 1)}
        />
      )}
    </div>
  );
}
