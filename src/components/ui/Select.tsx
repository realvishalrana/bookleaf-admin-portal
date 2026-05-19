import { SelectHTMLAttributes } from "react";
import type { SelectOption } from "@/constants/ticket";

interface Props extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  options: SelectOption[];
  label?: string;
  fullWidth?: boolean;
}

const BASE_CLASS =
  "rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-60";

export function Select({
  options,
  label,
  fullWidth = false,
  className = "",
  id,
  ...props
}: Props) {
  const selectId = id ?? props.name;

  const selectEl = (
    <select
      id={selectId}
      className={`${BASE_CLASS} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value || "__empty"} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );

  if (!label) return selectEl;

  return (
    <div>
      <label htmlFor={selectId} className="block text-xs font-medium text-slate-500">
        {label}
      </label>
      <div className="mt-1">{selectEl}</div>
    </div>
  );
}
