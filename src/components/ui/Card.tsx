import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: Props) {
  return (
    <div className={`rounded-xl border bg-white p-4 ${className}`.trim()}>
      {children}
    </div>
  );
}
