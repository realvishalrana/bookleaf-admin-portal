interface Props {
  summary: string;
}

export function AiSummaryBlock({ summary }: Props) {
  return (
    <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
        AI Summary
      </p>
      <p className="whitespace-pre-wrap text-sm text-blue-900">{summary}</p>
    </div>
  );
}
