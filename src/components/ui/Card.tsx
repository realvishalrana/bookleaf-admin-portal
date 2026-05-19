import { HTMLAttributes, ReactNode } from "react";

type Variant = "default" | "warning" | "info" | "alert";

const VARIANT_CLASS: Record<Variant, string> = {
  default: "border bg-white",
  warning: "border border-orange-200 bg-orange-50",
  info: "border border-blue-200 bg-blue-50",
  alert: "border border-dashed border-amber-300 bg-amber-50",
};

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: Variant;
  title?: string;
  headerAction?: ReactNode;
}

export function Card({
  children,
  variant = "default",
  title,
  headerAction,
  className = "",
  ...props
}: Props) {
  return (
    <div
      className={`rounded-xl p-4 ${VARIANT_CLASS[variant]} ${className}`.trim()}
      {...props}
    >
      {(title || headerAction) && (
        <div className="mb-3 flex items-center justify-between">
          {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
          {headerAction}
        </div>
      )}
      {children}
    </div>
  );
}
