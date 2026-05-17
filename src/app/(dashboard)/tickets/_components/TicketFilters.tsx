"use client";

/** Presentational filter bar for the ticket queue — four select controls. */

import type { TicketQueueFilters } from "@/types/ticket";

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
];

const CATEGORY_OPTIONS = [
  { value: "", label: "All categories" },
  { value: "ROYALTIES_PAYMENTS", label: "Royalties & Payments" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production" },
  { value: "EDITORIAL_CONTENT", label: "Editorial & Content" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "CONTRACT_RIGHTS", label: "Contract & Rights" },
  { value: "AUTHOR_ACCOUNT", label: "Author Account" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
];

const PRIORITY_OPTIONS = [
  { value: "", label: "All priorities" },
  { value: "CRITICAL", label: "Critical" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

const SORT_OPTIONS = [
  { value: "urgency", label: "Sort: Urgency" },
  { value: "createdAt_desc", label: "Sort: Newest first" },
  { value: "createdAt_asc", label: "Sort: Oldest first" },
];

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
        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 min-w-[220px]"
      />
      <Select value={filters.status} onChange={setStatus} options={STATUS_OPTIONS} aria-label="Filter by status" />
      <Select value={filters.category} onChange={setCategory} options={CATEGORY_OPTIONS} aria-label="Filter by category" />
      <Select value={filters.priority} onChange={setPriority} options={PRIORITY_OPTIONS} aria-label="Filter by priority" />
      <Select value={filters.sort} onChange={setSort} options={SORT_OPTIONS} aria-label="Sort tickets" />
    </div>
  );
}

interface SelectProps {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  "aria-label"?: string;
}

function Select({ value, onChange, options, "aria-label": ariaLabel }: SelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
