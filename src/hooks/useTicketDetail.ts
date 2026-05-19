"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { ApiError, getApiUrl } from "@/lib/api";
import { getErrorMessage } from "@/lib/errors";
import * as ticketsService from "@/services/tickets.service";
import type { AdminSummary } from "@/services/tickets.service";
import type { SimilarTicket, TicketDetail } from "@/types/ticket";

export interface UseTicketDetailReturn {
  ticket: TicketDetail | null;
  admins: AdminSummary[];
  draft: string;
  note: string;
  similarTickets: SimilarTicket[];
  summary: string | null;
  loading: boolean;
  saving: boolean;
  regenerating: boolean;
  summarising: boolean;
  draftError: string | null;
  summaryError: string | null;
  attachmentUrl: string | null;
  setDraft: (v: string) => void;
  setNote: (v: string) => void;
  patchTicket: (data: Record<string, unknown>) => Promise<void>;
  sendReply: (e: FormEvent) => Promise<void>;
  addNote: (e: FormEvent) => Promise<void>;
  summariseThread: () => Promise<void>;
  regenerateDraft: () => Promise<void>;
  clearDraftError: () => void;
}

export function useTicketDetail(ticketId: string): UseTicketDetailReturn {
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [admins, setAdmins] = useState<AdminSummary[]>([]);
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
    const [t, adminList] = await Promise.all([
      ticketsService.getTicket(ticketId),
      ticketsService.listAdmins(),
    ]);
    setTicket(t);
    setDraft(t.aiDraftResponse ?? "");
    setAdmins(adminList);
    if (!t.aiDraftResponse && t.aiLastError) {
      setDraftError(t.aiLastError);
    } else {
      setDraftError(null);
    }
    ticketsService
      .getSimilarTickets(ticketId)
      .then(setSimilarTickets)
      .catch(() => setSimilarTickets([]));
  }, [ticketId]);

  useEffect(() => {
    load()
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [load]);

  async function patchTicket(data: Record<string, unknown>) {
    setSaving(true);
    try {
      await ticketsService.patchTicket(ticketId, data);
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function sendReply(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !ticket) return;
    setSaving(true);
    try {
      await ticketsService.sendMessage(
        ticketId,
        draft,
        ticket.status === "OPEN" ? "IN_PROGRESS" : ticket.status
      );
      setDraft("");
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function addNote(e: FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    await ticketsService.addNote(ticketId, note);
    setNote("");
    await load();
  }

  async function summariseThread() {
    setSummarising(true);
    setSummaryError(null);
    try {
      const result = await ticketsService.summariseThread(ticketId);
      setSummary(result);
    } catch (err) {
      setSummaryError(getErrorMessage(err, "Failed to summarise"));
    } finally {
      setSummarising(false);
    }
  }

  async function regenerateDraft() {
    setRegenerating(true);
    try {
      const result = await ticketsService.regenerateDraft(ticketId);
      setDraft(result);
      setDraftError(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 503) {
        setDraftError(getErrorMessage(err, "AI unavailable"));
      }
    } finally {
      setRegenerating(false);
    }
  }

  const attachmentUrl = ticket?.attachmentUrl
    ? `${getApiUrl()}${ticket.attachmentUrl}`
    : null;

  return {
    ticket,
    admins,
    draft,
    note,
    similarTickets,
    summary,
    loading,
    saving,
    regenerating,
    summarising,
    draftError,
    summaryError,
    attachmentUrl,
    setDraft,
    setNote,
    patchTicket,
    sendReply,
    addNote,
    summariseThread,
    regenerateDraft,
    clearDraftError: () => setDraftError(null),
  };
}
