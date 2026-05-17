"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { useAuthUser } from "@/hooks/useAuthUser";
import { StatusBadge } from "@/components/StatusBadge";
import type { TicketDetail, SimilarTicket } from "@/types/ticket";

const CATEGORIES = [
  "ROYALTY_PAYMENTS",
  "ISBN_METADATA",
  "PRINTING_QUALITY",
  "DISTRIBUTION_AVAILABILITY",
  "BOOK_STATUS_PRODUCTION",
  "GENERAL_INQUIRY",
];

export default function AdminTicketDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const me = useAuthUser();
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [admins, setAdmins] = useState<{ id: string; name: string | null }[]>(
    []
  );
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
      api<{ admins: { id: string; name: string | null }[] }>(
        "/api/v1/admin/admins"
      ),
    ]);
    setTicket(t.ticket);
    setDraft(t.ticket.aiDraftResponse ?? "");
    setAdmins(a.admins);
    if (!t.ticket.aiDraftResponse && t.ticket.aiLastError) {
      setDraftError(t.ticket.aiLastError);
    } else {
      setDraftError(null);
    }
    api<{ similar: SimilarTicket[] }>(`/api/v1/admin/tickets/${id}/ai/duplicates`)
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
      const msg =
        err instanceof ApiError
          ? ((err.details as { message?: string })?.message ?? err.message)
          : "Failed to summarise";
      setSummaryError(msg);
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
        const msg =
          (err.details as { message?: string })?.message ??
          err.message ??
          "AI unavailable";
        setDraftError(msg);
      }
    } finally {
      setRegenerating(false);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (!ticket) return <p>Not found</p>;

  return (
    <div>
      <Link href="/tickets" className="text-sm text-indigo-600 hover:underline">
        ← Queue
      </Link>
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <div className="rounded-xl border bg-white p-4">
            <h2 className="font-bold">{ticket.subject}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {ticket.author.name} · {ticket.author.email}
            </p>
            <p className="mt-1 text-sm">
              Book: {ticket.book?.title ?? "General"}
            </p>
            {ticket.attachmentUrl && (
              <div className="mt-3">
                <p className="text-xs font-medium text-slate-500">Attachment</p>
                <a
                  href={`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}${ticket.attachmentUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}${ticket.attachmentUrl}`}
                    alt="Ticket attachment"
                    className="mt-1 w-full rounded-lg border border-slate-200 object-contain"
                  />
                </a>
              </div>
            )}
            {ticket.aiLastError && (
              <p className="mt-2 text-xs text-amber-600">{ticket.aiLastError}</p>
            )}
            <div className="mt-4 space-y-3">
              <label className="block text-xs font-medium text-slate-500">
                Status
              </label>
              <select
                value={ticket.status}
                onChange={(e) => patchTicket({ status: e.target.value })}
                disabled={saving}
                className="w-full rounded border px-2 py-1 text-sm"
              >
                {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
              <label className="block text-xs font-medium text-slate-500">
                Category {ticket.aiCategory && `(AI: ${ticket.aiCategory})`}
              </label>
              <select
                value={ticket.adminCategory ?? ticket.category ?? ""}
                onChange={(e) =>
                  patchTicket({ adminCategory: e.target.value })
                }
                className="w-full rounded border px-2 py-1 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
              <label className="block text-xs font-medium text-slate-500">
                Priority {ticket.aiPriority && `(AI: ${ticket.aiPriority})`}
              </label>
              <select
                value={ticket.adminPriority ?? ticket.priority ?? ""}
                onChange={(e) =>
                  patchTicket({ adminPriority: e.target.value })
                }
                className="w-full rounded border px-2 py-1 text-sm"
              >
                {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <label className="block text-xs font-medium text-slate-500">
                Assigned to
              </label>
              <select
                value={ticket.assignedAdmin?.id ?? me?.id ?? ""}
                onChange={(e) =>
                  patchTicket({ assignedAdminId: e.target.value })
                }
                className="w-full rounded border px-2 py-1 text-sm"
              >
                {admins.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name ?? a.id}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {similarTickets.length > 0 && (
            <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-orange-900">
                  Similar open tickets
                </h3>
                <span className="rounded-full bg-orange-200 px-2 py-0.5 text-xs font-bold text-orange-900">
                  {similarTickets.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-orange-700">
                AI detected similar issues — may indicate a systemic problem.
              </p>
              <ul className="mt-3 space-y-2">
                {similarTickets.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/tickets/${t.id}`}
                      className="block rounded-lg border border-orange-200 bg-white p-2 hover:border-orange-400"
                    >
                      <p className="truncate text-xs font-medium text-slate-800">
                        {t.subject}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                        {t.author.name} · <StatusBadge status={t.status} />
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4">
            <h3 className="text-sm font-semibold text-amber-900">
              Internal notes (not visible to author)
            </h3>
            <ul className="mt-2 space-y-2 text-sm">
              {ticket.notes.map((n) => (
                <li key={n.id} className="rounded bg-white p-2">
                  <p className="text-xs text-slate-500">{n.adminName}</p>
                  <p>{n.body}</p>
                </li>
              ))}
            </ul>
            <form onSubmit={addNote} className="mt-3">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                className="w-full rounded border px-2 py-1 text-sm"
                placeholder="Add internal note…"
              />
              <button
                type="submit"
                className="mt-2 text-sm text-indigo-600 hover:underline"
              >
                Save note
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border bg-white p-4">
            <h3 className="font-semibold">Original query</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
              {ticket.description}
            </p>
          </div>
          <div className="rounded-xl border bg-white p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Conversation</h3>
              <button
                type="button"
                onClick={summariseThread}
                disabled={summarising}
                className="text-sm text-indigo-600 hover:underline disabled:opacity-50"
              >
                {summarising ? "Summarising…" : summary ? "Re-summarise" : "Summarise thread"}
              </button>
            </div>
            {summary && (
              <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
                <p className="text-xs font-semibold text-blue-800 uppercase tracking-wide mb-1">
                  AI Summary
                </p>
                <p className="text-sm text-blue-900 whitespace-pre-wrap">{summary}</p>
              </div>
            )}
            {summaryError && (
              <p className="mt-2 text-xs text-red-600">{summaryError}</p>
            )}
            <ul className="mt-3 space-y-2">
              {ticket.messages.map((m) => (
                <li
                  key={m.id}
                  className={`rounded p-3 text-sm ${
                    m.isFromAdmin ? "bg-indigo-50" : "bg-slate-50"
                  }`}
                >
                  <p className="text-xs text-slate-500">
                    {m.isFromAdmin ? "Support" : "Author"} ·{" "}
                    {new Date(m.createdAt).toLocaleString()}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <form
            onSubmit={sendReply}
            className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">AI-drafted response (editable)</h3>
              <button
                type="button"
                onClick={() => { setDraftError(null); regenerateDraft(); }}
                disabled={regenerating}
                className="text-sm text-indigo-600 hover:underline disabled:opacity-50"
              >
                {regenerating ? "Regenerating…" : "Regenerate draft"}
              </button>
            </div>
            {draftError && (
              <div className="mt-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-800">
                <span className="font-medium">AI unavailable:</span> {draftError}. You can still write and send a reply manually below.
              </div>
            )}
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={8}
              className="mt-3 w-full rounded-lg border bg-white px-3 py-2 text-sm"
              placeholder="Write or edit reply to author…"
            />
            <button
              type="submit"
              disabled={saving || !draft.trim()}
              className="mt-3 rounded-lg bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Sending…" : "Send to author"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
