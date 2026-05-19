import { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextArea } from "@/components/ui/TextArea";

interface Props {
  draft: string;
  draftError: string | null;
  saving: boolean;
  regenerating: boolean;
  onDraftChange: (v: string) => void;
  onRegenerate: () => void;
  onClearDraftError: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function ReplyDraftForm({
  draft,
  draftError,
  saving,
  regenerating,
  onDraftChange,
  onRegenerate,
  onClearDraftError,
  onSubmit,
}: Props) {
  return (
    <Card
      className="border-indigo-200 bg-indigo-50/30"
      title="AI-drafted response (editable)"
      headerAction={
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            onClearDraftError();
            onRegenerate();
          }}
          disabled={regenerating}
        >
          {regenerating ? "Regenerating…" : "Regenerate draft"}
        </Button>
      }
    >
      {draftError && (
        <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          <span className="font-medium">AI unavailable:</span> {draftError}. You can
          still write and send a reply manually below.
        </div>
      )}
      <form onSubmit={onSubmit}>
        <TextArea
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          rows={8}
          className="mt-3"
          placeholder="Write or edit reply to author…"
        />
        <Button
          type="submit"
          variant="primary"
          className="mt-3"
          disabled={saving || !draft.trim()}
        >
          {saving ? "Sending…" : "Send to author"}
        </Button>
      </form>
    </Card>
  );
}
