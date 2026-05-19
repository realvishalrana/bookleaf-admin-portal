/** Shared ticket filter and form options — must match backend Prisma enums. */

export interface SelectOption {
  value: string;
  label: string;
}

export const TICKET_STATUS_OPTIONS: SelectOption[] = [
  { value: "", label: "All statuses" },
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
];

export const TICKET_STATUS_FORM_OPTIONS: SelectOption[] = [
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
];

export const TICKET_CATEGORY_OPTIONS: SelectOption[] = [
  { value: "", label: "All categories" },
  { value: "ROYALTY_PAYMENTS", label: "Royalty & Payments" },
  { value: "ISBN_METADATA", label: "ISBN & Metadata" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
];

export const TICKET_CATEGORY_FORM_OPTIONS: SelectOption[] = [
  { value: "ROYALTY_PAYMENTS", label: "Royalty & Payments" },
  { value: "ISBN_METADATA", label: "ISBN & Metadata" },
  { value: "PRINTING_QUALITY", label: "Printing & Quality" },
  { value: "DISTRIBUTION_AVAILABILITY", label: "Distribution & Availability" },
  { value: "BOOK_STATUS_PRODUCTION", label: "Book Status & Production" },
  { value: "GENERAL_INQUIRY", label: "General Inquiry" },
];

export const TICKET_PRIORITY_OPTIONS: SelectOption[] = [
  { value: "", label: "All priorities" },
  { value: "CRITICAL", label: "Critical" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

export const TICKET_PRIORITY_FORM_OPTIONS: SelectOption[] = [
  { value: "CRITICAL", label: "Critical" },
  { value: "HIGH", label: "High" },
  { value: "MEDIUM", label: "Medium" },
  { value: "LOW", label: "Low" },
];

export const TICKET_SORT_OPTIONS: SelectOption[] = [
  { value: "urgency", label: "Sort: Urgency" },
  { value: "createdAt_desc", label: "Sort: Newest first" },
  { value: "createdAt_asc", label: "Sort: Oldest first" },
];
