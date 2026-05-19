"use client";

import { useCallback, useEffect, useState } from "react";
import { listTickets } from "@/services/tickets.service";
import type { QueueTicket, TicketQueueFilters, PaginationMeta } from "@/types/ticket";

export type { QueueTicket, TicketQueueFilters } from "@/types/ticket";

const SEARCH_DEBOUNCE_MS = 300;

export interface UseTicketQueueReturn {
  tickets: QueueTicket[];
  loading: boolean;
  error: string | null;
  filters: TicketQueueFilters;
  search: string;
  page: number;
  pagination: PaginationMeta | null;
  setStatus: (v: string) => void;
  setCategory: (v: string) => void;
  setPriority: (v: string) => void;
  setSort: (v: string) => void;
  setSearch: (v: string) => void;
  setPage: (v: number) => void;
}

export function useTicketQueue(): UseTicketQueueReturn {
  const [tickets, setTickets] = useState<QueueTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);

  const [status, setStatusRaw] = useState("");
  const [category, setCategoryRaw] = useState("");
  const [priority, setPriorityRaw] = useState("");
  const [sort, setSortRaw] = useState("urgency");
  const [search, setSearchRaw] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPageRaw] = useState(1);

  const filters: TicketQueueFilters = { status, category, priority, sort };

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchTickets = useCallback(
    async (currentPage: number, currentSearch: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await listTickets(filters, currentSearch, currentPage);
        setTickets(data.tickets);
        setPagination({
          total: data.total,
          page: data.page,
          totalPages: data.totalPages,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load tickets");
      } finally {
        setLoading(false);
      }
    },
    [status, category, priority, sort]
  );

  useEffect(() => {
    fetchTickets(page, debouncedSearch);
  }, [fetchTickets, page, debouncedSearch]);

  function setStatus(v: string) {
    setStatusRaw(v);
    setPageRaw(1);
  }
  function setCategory(v: string) {
    setCategoryRaw(v);
    setPageRaw(1);
  }
  function setPriority(v: string) {
    setPriorityRaw(v);
    setPageRaw(1);
  }
  function setSort(v: string) {
    setSortRaw(v);
    setPageRaw(1);
  }
  function setPage(v: number) {
    setPageRaw(v);
  }

  function setSearch(v: string) {
    setSearchRaw(v);
    setPageRaw(1);
  }

  return {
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
  };
}
