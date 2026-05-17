/** Shared TypeScript interfaces for all ticket-related data. */

export interface PaginationMeta {
  total: number;
  page: number;
  totalPages: number;
}

export interface QueueTicket {
  id: string;
  subject: string;
  status: string;
  categoryLabel: string | null;
  priority: string | null;
  aiLastError: string | null;
  author: { id: string; name: string; email: string };
  book: { id: string; title: string } | null;
  assignedAdmin: { id: string; name: string | null } | null;
  createdAt: string;
}

export interface TicketQueueFilters {
  status: string;
  category: string;
  priority: string;
  sort: string;
}

export interface TicketMessage {
  id: string;
  body: string;
  isFromAdmin: boolean;
  senderName: string | null;
  createdAt: string;
}

export interface TicketNote {
  id: string;
  body: string;
  adminName: string | null;
  createdAt: string;
}

export interface SimilarTicket {
  id: string;
  subject: string;
  status: string;
  createdAt: string;
  author: { id: string; name: string };
}

export interface TicketDetail {
  id: string;
  subject: string;
  description: string;
  status: string;
  category: string | null;
  categoryLabel: string | null;
  priority: string | null;
  aiCategory: string | null;
  aiPriority: string | null;
  adminCategory: string | null;
  adminPriority: string | null;
  aiDraftResponse: string | null;
  aiLastError: string | null;
  attachmentUrl: string | null;
  author: { id: string; name: string; email: string };
  book: { id: string; title: string; status: string } | null;
  assignedAdmin: { id: string; name: string | null } | null;
  messages: TicketMessage[];
  notes: TicketNote[];
}
