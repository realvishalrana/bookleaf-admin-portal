interface Props {
  message?: string;
  className?: string;
}

export function LoadingState({ message = "Loading…", className = "" }: Props) {
  return (
    <p className={`text-sm text-slate-500 ${className}`.trim()}>{message}</p>
  );
}
