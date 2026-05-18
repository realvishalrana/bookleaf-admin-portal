"use client";

import { FormEvent } from "react";
import { Button } from "@/components/ui/Button";

interface Props {
  draft: string;
  draftError: string | null;
  saving: boolean;
  regenerating: boolean;
  onDraftChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onRegenerate: () => void;
  onClearDraftError: () => void;
}

export function ReplyDraftForm({
  draft,
  draftError,
  saving,
  regenerating,
  onDraftChange,
  onSubmit,
  onRegenerate,
  onClearDraftError,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">AI-drafted response (editable)</h3>
        <Button
          variant="link"
          type="button"
          onClick={() => {
            onClearDraftError();
            onRegenerate();
          }}
          disabled={regenerating}
        >
          {regenerating ? "Regenerating…" : "Regenerate draft"}
        </Button>
      </div>
      {draftError && (
        <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          <span className="font-medium">AI unavailable:</span> {draftError}. You
          can still write and send a reply manually below.
        </div>
      )}
      <textarea
        value={draft}
        onChange={(e) => onDraftChange(e.target.value)}
        rows={8}
        className="mt-3 w-full rounded-lg border bg-white px-3 py-2 text-sm"
        placeholder="Write or edit reply to author…"
      />
      <Button
        type="submit"
        disabled={saving || !draft.trim()}
        className="mt-3"
      >
        {saving ? "Sending…" : "Send to author"}
      </Button>
    </form>
  );
}
