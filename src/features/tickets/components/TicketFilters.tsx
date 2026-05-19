"use client";

import { TextInput } from "@/components/ui/TextInput";
import { Select } from "@/components/ui/Select";
import {
  TICKET_CATEGORY_OPTIONS,
  TICKET_PRIORITY_OPTIONS,
  TICKET_SORT_OPTIONS,
  TICKET_STATUS_OPTIONS,
} from "@/constants/ticket";
import type { TicketQueueFilters } from "@/types/ticket";

interface Props {
  filters: TicketQueueFilters;
  search: string;
  setStatus: (v: string) => void;
  setCategory: (v: string) => void;
  setPriority: (v: string) => void;
  setSort: (v: string) => void;
  onSearch: (v: string) => void;
}

export function TicketFilters({
  filters,
  search,
  setStatus,
  setCategory,
  setPriority,
  setSort,
  onSearch,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search by subject or author…"
        aria-label="Search tickets"
        className="min-w-[220px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <Select
        value={filters.status}
        onChange={(e) => setStatus(e.target.value)}
        options={TICKET_STATUS_OPTIONS}
        aria-label="Filter by status"
      />
      <Select
        value={filters.category}
        onChange={(e) => setCategory(e.target.value)}
        options={TICKET_CATEGORY_OPTIONS}
        aria-label="Filter by category"
      />
      <Select
        value={filters.priority}
        onChange={(e) => setPriority(e.target.value)}
        options={TICKET_PRIORITY_OPTIONS}
        aria-label="Filter by priority"
      />
      <Select
        value={filters.sort}
        onChange={(e) => setSort(e.target.value)}
        options={TICKET_SORT_OPTIONS}
        aria-label="Sort tickets"
      />
    </div>
  );
}
