import { api } from "@/lib/api";
import type {
  QueueTicket,
  TicketDetail,
  TicketQueueFilters,
  SimilarTicket,
} from "@/types/ticket";

const PAGE_LIMIT = 20;

export interface AdminSummary {
  id: string;
  name: string | null;
}

export interface TicketListResult {
  tickets: QueueTicket[];
  total: number;
  page: number;
  totalPages: number;
}

export function buildTicketListQuery(
  filters: TicketQueueFilters,
  search: string,
  page: number
): string {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.category) params.set("category", filters.category);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.sort) params.set("sort", filters.sort);
  if (search) params.set("search", search);
  params.set("page", String(page));
  params.set("limit", String(PAGE_LIMIT));
  return params.toString();
}

export async function listTickets(
  filters: TicketQueueFilters,
  search: string,
  page: number
): Promise<TicketListResult> {
  const query = buildTicketListQuery(filters, search, page);
  return api<TicketListResult>(`/api/v1/admin/tickets?${query}`);
}

export async function getTicket(id: string): Promise<TicketDetail> {
  const data = await api<{ ticket: TicketDetail }>(`/api/v1/admin/tickets/${id}`);
  return data.ticket;
}

export async function listAdmins(): Promise<AdminSummary[]> {
  const data = await api<{ admins: AdminSummary[] }>("/api/v1/admin/admins");
  return data.admins;
}

export async function patchTicket(
  id: string,
  data: Record<string, unknown>
): Promise<void> {
  await api(`/api/v1/admin/tickets/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function sendMessage(
  id: string,
  body: string,
  status?: string
): Promise<void> {
  await api(`/api/v1/admin/tickets/${id}/messages`, {
    method: "POST",
    body: JSON.stringify({ body, status }),
  });
}

export async function addNote(id: string, body: string): Promise<void> {
  await api(`/api/v1/admin/tickets/${id}/notes`, {
    method: "POST",
    body: JSON.stringify({ body }),
  });
}

export async function getSimilarTickets(id: string): Promise<SimilarTicket[]> {
  const data = await api<{ similar: SimilarTicket[] }>(
    `/api/v1/admin/tickets/${id}/ai/duplicates`
  );
  return data.similar;
}

export async function summariseThread(id: string): Promise<string> {
  const data = await api<{ summary: string }>(
    `/api/v1/admin/tickets/${id}/ai/summary`,
    { method: "POST" }
  );
  return data.summary;
}

export async function regenerateDraft(id: string): Promise<string> {
  const data = await api<{ draft: string }>(
    `/api/v1/admin/tickets/${id}/ai/draft`,
    { method: "POST" }
  );
  return data.draft;
}
