"use client";

import { useTicketQueue } from "@/hooks/useTicketQueue";
import { TicketFilters } from "@/features/tickets/components/TicketFilters";
import { TicketTable } from "@/features/tickets/components/TicketTable";
import { Alert } from "@/components/ui/Alert";
import { LoadingState } from "@/components/ui/LoadingState";
import { Card } from "@/components/ui/Card";

export default function AdminTicketsPage() {
  const {
    tickets,
    loading,
    error,
    filters,
    search,
    page,
    pagination,
    setStatus,
    setCategory,
    setPriority,
    setSort,
    setSearch,
    setPage,
  } = useTicketQueue();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Ticket Queue</h2>

      <Card className="mt-4">
        <TicketFilters
          filters={filters}
          search={search}
          setStatus={setStatus}
          setCategory={setCategory}
          setPriority={setPriority}
          setSort={setSort}
          onSearch={setSearch}
        />
      </Card>

      {error && <Alert className="mt-3">{error}</Alert>}

      {loading && <LoadingState className="mt-6" />}

      {!loading && (
        <div className="mt-6">
          <TicketTable
            tickets={tickets}
            page={page}
            pagination={pagination}
            onPageChange={setPage}
          />
        </div>
      )}

      {pagination && (
        <p className="mt-2 text-right text-xs text-slate-400">
          {pagination.total} ticket{pagination.total !== 1 ? "s" : ""} total
        </p>
      )}
    </div>
  );
}
