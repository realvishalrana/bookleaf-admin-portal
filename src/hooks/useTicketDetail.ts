"use client";

/** Data-fetching and mutation hook for admin ticket detail — owns all API/business logic. */

import { FormEvent, useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { SimilarTicket, TicketDetail } from "@/types/ticket";

export interface AdminOption {
  id: string;
  name: string | null;
}

export interface UseTicketDetailReturn {
  ticket: TicketDetail | null;
  admins: AdminOption[];
  similarTickets: SimilarTicket[];
  loading: boolean;
  saving: boolean;
  regenerating: boolean;
  summarising: boolean;
  draft: string;
  note: string;
  draftError: string | null;
  summary: string | null;
  summaryError: string | null;
  setDraft: (v: string) => void;
  setNote: (v: string) => void;
  patchTicket: (data: Record<string, unknown>) => Promise<void>;
  sendReply: (e: FormEvent) => Promise<void>;
  addNote: (e: FormEvent) => Promise<void>;
  summariseThread: () => Promise<void>;
  regenerateDraft: () => Promise<void>;
  clearDraftError: () => void;
}

function parseApiMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    return (err.details as { message?: string })?.message ?? err.message;
  }
  return fallback;
}

export function useTicketDetail(id: string): UseTicketDetailReturn {
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [admins, setAdmins] = useState<AdminOption[]>([]);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [similarTickets, setSimilarTickets] = useState<SimilarTicket[]>([]);
  const [summary, setSummary] = useState<string | null>(null);
  const [summarising, setSummarising] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [t, a] = await Promise.all([
      api<{ ticket: TicketDetail }>(`/api/v1/admin/tickets/${id}`),
      api<{ admins: AdminOption[] }>("/api/v1/admin/admins"),
    ]);
    setTicket(t.ticket);
    setDraft(t.ticket.aiDraftResponse ?? "");
    setAdmins(a.admins);
    if (!t.ticket.aiDraftResponse && t.ticket.aiLastError) {
      setDraftError(t.ticket.aiLastError);
    } else {
      setDraftError(null);
    }
    api<{ similar: SimilarTicket[] }>(
      `/api/v1/admin/tickets/${id}/ai/duplicates`
    )
      .then((d) => setSimilarTickets(d.similar))
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    load()
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [load]);

  async function patchTicket(data: Record<string, unknown>) {
    setSaving(true);
    try {
      await api(`/api/v1/admin/tickets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function sendReply(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setSaving(true);
    try {
      await api(`/api/v1/admin/tickets/${id}/messages`, {
        method: "POST",
        body: JSON.stringify({
          body: draft,
          status: ticket?.status === "OPEN" ? "IN_PROGRESS" : ticket?.status,
        }),
      });
      setDraft("");
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function addNote(e: FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    await api(`/api/v1/admin/tickets/${id}/notes`, {
      method: "POST",
      body: JSON.stringify({ body: note }),
    });
    setNote("");
    await load();
  }

  async function summariseThread() {
    setSummarising(true);
    setSummaryError(null);
    try {
      const res = await api<{ summary: string }>(
        `/api/v1/admin/tickets/${id}/ai/summary`,
        { method: "POST" }
      );
      setSummary(res.summary);
    } catch (err) {
      setSummaryError(parseApiMessage(err, "Failed to summarise"));
    } finally {
      setSummarising(false);
    }
  }

  async function regenerateDraft() {
    setRegenerating(true);
    try {
      const res = await api<{ draft: string }>(
        `/api/v1/admin/tickets/${id}/ai/draft`,
        { method: "POST" }
      );
      setDraft(res.draft);
    } catch (err) {
      if (err instanceof ApiError && err.status === 503) {
        setDraftError(parseApiMessage(err, "AI unavailable"));
      }
    } finally {
      setRegenerating(false);
    }
  }

  function clearDraftError() {
    setDraftError(null);
  }

  return {
    ticket,
    admins,
    similarTickets,
    loading,
    saving,
    regenerating,
    summarising,
    draft,
    note,
    draftError,
    summary,
    summaryError,
    setDraft,
    setNote,
    patchTicket,
    sendReply,
    addNote,
    summariseThread,
    regenerateDraft,
    clearDraftError,
  };
}
