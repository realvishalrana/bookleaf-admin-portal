/** Ticket enums and labels — aligned with Prisma TicketCategory / Priority / status. */

export const TICKET_STATUSES = [
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
] as const;

export const TICKET_CATEGORIES = [
  { value: "ROYALTY_PAYMENTS", label: "Royalty & Payments" },
  { value: "ISBN_METADATA", label: "ISBN & Metadata Issues" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production Updates" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
] as const;

export const TICKET_PRIORITIES = [
  { value: "CRITICAL", label: "Critical" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
] as const;

export const STATUS_FILTER_OPTIONS = [
  { value: "", label: "All statuses" },
  ...TICKET_STATUSES.map((s) => ({ value: s.value, label: s.label })),
];

export const CATEGORY_FILTER_OPTIONS = [
  { value: "", label: "All categories" },
  ...TICKET_CATEGORIES.map((c) => ({ value: c.value, label: c.label })),
];

export const PRIORITY_FILTER_OPTIONS = [
  { value: "", label: "All priorities" },
  ...TICKET_PRIORITIES.map((p) => ({ value: p.value, label: p.label })),
];

export const SORT_OPTIONS = [
  { value: "urgency", label: "Sort: Urgency" },
  { value: "createdAt_desc", label: "Sort: Newest first" },
  { value: "createdAt_asc", label: "Sort: Oldest first" },
] as const;

export const STATUS_LABEL: Record<string, string> = Object.fromEntries(
  TICKET_STATUSES.map((s) => [s.value, s.label])
);

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  TICKET_CATEGORIES.map((c) => [c.value, c.label])
);

export function formatCategory(value: string): string {
  return CATEGORY_LABEL[value] ?? value.replace(/_/g, " ");
}
