"use client";

/** Presentational filter bar for the ticket queue — four select controls. */

import {
  CATEGORY_FILTER_OPTIONS,
  PRIORITY_FILTER_OPTIONS,
  SORT_OPTIONS,
  STATUS_FILTER_OPTIONS,
} from "@/constants/ticket";
import { Select } from "@/components/ui/Select";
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
        onChange={setStatus}
        options={STATUS_FILTER_OPTIONS}
        aria-label="Filter by status"
      />
      <Select
        value={filters.category}
        onChange={setCategory}
        options={CATEGORY_FILTER_OPTIONS}
        aria-label="Filter by category"
      />
      <Select
        value={filters.priority}
        onChange={setPriority}
        options={PRIORITY_FILTER_OPTIONS}
        aria-label="Filter by priority"
      />
      <Select
        value={filters.sort}
        onChange={setSort}
        options={[...SORT_OPTIONS]}
        aria-label="Sort tickets"
      />
    </div>
  );
}
