import { ReactNode } from "react";

interface Props {
  sidebar: ReactNode;
  main: ReactNode;
}

export function TicketDetailLayout({ sidebar, main }: Props) {
  return (
    <div className="mt-4 grid gap-6 lg:grid-cols-3">
      {sidebar}
      <div className="space-y-4 lg:col-span-2">{main}</div>
    </div>
  );
}
