import { Select } from "@/components/ui/Select";
import {
  TICKET_CATEGORY_FORM_OPTIONS,
  TICKET_PRIORITY_FORM_OPTIONS,
  TICKET_STATUS_FORM_OPTIONS,
} from "@/constants/ticket";
import type { AdminSummary } from "@/services/tickets.service";
import type { TicketDetail } from "@/types/ticket";

interface Props {
  ticket: TicketDetail;
  admins: AdminSummary[];
  currentAdminId?: string;
  saving: boolean;
  onPatch: (data: Record<string, unknown>) => void;
}

export function TicketMetadataForm({
  ticket,
  admins,
  currentAdminId,
  saving,
  onPatch,
}: Props) {
  const adminOptions = admins.map((a) => ({
    value: a.id,
    label: a.name ?? a.id,
  }));

  return (
    <div className="mt-4 space-y-3">
      <Select
        label="Status"
        options={TICKET_STATUS_FORM_OPTIONS}
        value={ticket.status}
        onChange={(e) => onPatch({ status: e.target.value })}
        disabled={saving}
        fullWidth
      />
      <Select
        label={
          ticket.aiCategory
            ? `Category (AI: ${ticket.aiCategory})`
            : "Category"
        }
        options={TICKET_CATEGORY_FORM_OPTIONS}
        value={ticket.adminCategory ?? ticket.category ?? ""}
        onChange={(e) => onPatch({ adminCategory: e.target.value })}
        fullWidth
      />
      <Select
        label={
          ticket.aiPriority
            ? `Priority (AI: ${ticket.aiPriority})`
            : "Priority"
        }
        options={TICKET_PRIORITY_FORM_OPTIONS}
        value={ticket.adminPriority ?? ticket.priority ?? ""}
        onChange={(e) => onPatch({ adminPriority: e.target.value })}
        fullWidth
      />
      <Select
        label="Assigned to"
        options={adminOptions}
        value={ticket.assignedAdmin?.id ?? currentAdminId ?? ""}
        onChange={(e) => onPatch({ assignedAdminId: e.target.value })}
        fullWidth
      />
    </div>
  );
}
