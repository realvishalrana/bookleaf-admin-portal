"use client";

import { Card } from "@/components/ui/Card";

interface Props {
  description: string;
}

export function OriginalQueryCard({ description }: Props) {
  return (
    <Card>
      <h3 className="font-semibold">Original query</h3>
      <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
        {description}
      </p>
    </Card>
  );
}
