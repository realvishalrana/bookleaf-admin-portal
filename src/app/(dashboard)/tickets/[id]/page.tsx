"use client";

import { useParams } from "next/navigation";
import { useTicketDetail } from "@/hooks/useTicketDetail";
import { TicketDetailView } from "@/features/tickets/components/detail/TicketDetailView";
import { LoadingState } from "@/components/ui/LoadingState";
import { EmptyState } from "@/components/ui/EmptyState";

export default function AdminTicketDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const detail = useTicketDetail(id);

  if (detail.loading) return <LoadingState />;
  if (!detail.ticket) return <EmptyState message="Ticket not found" />;

  return <TicketDetailView {...detail} />;
}
