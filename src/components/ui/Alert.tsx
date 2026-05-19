import { ReactNode } from "react";

type Variant = "error" | "warning" | "info";

const VARIANT_CLASS: Record<Variant, string> = {
  error: "bg-red-50 text-red-600 border-red-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  info: "bg-blue-50 text-blue-900 border-blue-200",
};

interface Props {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

export function Alert({ variant = "error", children, className = "" }: Props) {
  return (
    <p
      className={`rounded-md border px-4 py-2 text-sm ${VARIANT_CLASS[variant]} ${className}`.trim()}
      role="alert"
    >
      {children}
    </p>
  );
}
