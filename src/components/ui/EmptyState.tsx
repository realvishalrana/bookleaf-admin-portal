interface Props {
  message?: string;
  colSpan?: number;
}

export function EmptyState({
  message = "No items found.",
  colSpan,
}: Props) {
  if (colSpan) {
    return (
      <tr>
        <td colSpan={colSpan} className="px-4 py-10 text-center text-sm text-slate-400">
          {message}
        </td>
      </tr>
    );
  }

  return <p className="text-sm text-slate-500">{message}</p>;
}
