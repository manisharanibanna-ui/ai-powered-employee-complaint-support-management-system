import type { ReactElement } from "react";

import type { ComplaintStatus } from "@/lib/complaints";

const STATUS_STYLES: Record<ComplaintStatus, string> = {
  Submitted:
    "bg-status-submitted-bg text-status-submitted border-status-submitted-border",
  "In Progress":
    "bg-status-progress-bg text-status-progress border-status-progress-border",
  Resolved:
    "bg-status-resolved-bg text-status-resolved border-status-resolved-border",
};

const STATUS_DOTS: Record<ComplaintStatus, string> = {
  Submitted: "bg-status-submitted",
  "In Progress": "bg-status-progress",
  Resolved: "bg-status-resolved",
};

export function StatusBadge({ status }: { status: ComplaintStatus }): ReactElement {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOTS[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}