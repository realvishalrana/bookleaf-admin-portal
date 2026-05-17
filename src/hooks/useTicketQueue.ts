"use client";

/** Data-fetching hook for the admin ticket queue — owns filter, search, page state and API calls. */

import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { QueueTicket, TicketQueueFilters, PaginationMeta } from "@/types/ticket";

export type { QueueTicket, TicketQueueFilters } from "@/types/ticket";

const PAGE_LIMIT = 20;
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
  const [page, setPageRaw] = useState(1);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchTickets = useCallback(
    (currentPage: number, currentSearch: string) => {
      const params = new URLSearchParams();
      if (status) params.set("status", status);
      if (category) params.set("category", category);
      if (priority) params.set("priority", priority);
      if (sort) params.set("sort", sort);
      if (currentSearch) params.set("search", currentSearch);
      params.set("page", String(currentPage));
      params.set("limit", String(PAGE_LIMIT));

      setLoading(true);
      setError(null);

      api<{ tickets: QueueTicket[]; total: number; page: number; totalPages: number }>(
        `/api/v1/admin/tickets?${params.toString()}`
      )
        .then((data) => {
          setTickets(data.tickets);
          setPagination({ total: data.total, page: data.page, totalPages: data.totalPages });
        })
        .catch((err) =>
          setError(err instanceof Error ? err.message : "Failed to load tickets")
        )
        .finally(() => setLoading(false));
    },
    [status, category, priority, sort]
  );

  // Re-fetch when filters or page change
  useEffect(() => {
    fetchTickets(page, search);
  }, [fetchTickets, page]); // eslint-disable-line react-hooks/exhaustive-deps

  // Setters that reset page to 1 on filter changes
  function setStatus(v: string) { setStatusRaw(v); setPageRaw(1); }
  function setCategory(v: string) { setCategoryRaw(v); setPageRaw(1); }
  function setPriority(v: string) { setPriorityRaw(v); setPageRaw(1); }
  function setSort(v: string) { setSortRaw(v); setPageRaw(1); }
  function setPage(v: number) { setPageRaw(v); }

  // Debounced search — resets page to 1 after debounce
  function setSearch(v: string) {
    setSearchRaw(v);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPageRaw(1);
      fetchTickets(1, v);
    }, SEARCH_DEBOUNCE_MS);
  }

  return {
    tickets,
    loading,
    error,
    filters: { status, category, priority, sort },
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
