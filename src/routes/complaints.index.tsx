import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactElement } from "react";

import { useComplaints } from "@/components/complaints-provider";
import { StatusBadge } from "@/components/status-badge";
import { formatDisplayDate } from "@/lib/complaints";

export const Route = createFileRoute("/complaints/")({
  head: () => ({
    meta: [
      { title: "My Complaints · ABC Logistics" },
      {
        name: "description",
        content: "Browse ABC Logistics complaints, categories, references, and statuses.",
      },
      { property: "og:title", content: "My Complaints · ABC Logistics" },
      {
        property: "og:description",
        content: "Browse ABC Logistics complaints, categories, references, and statuses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComplaintListPage,
});

function ComplaintListPage(): ReactElement {
  const { complaints } = useComplaints();

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            My Complaints
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Select any complaint to inspect its full description and current status.
          </p>
        </div>
        <Link
          to="/submit"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Submit Complaint
        </Link>
      </section>

      <section
        aria-label="Complaint list"
        className="overflow-hidden rounded-lg border border-border bg-card"
      >
        {complaints.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            No complaints found. Submit a new complaint to record your issue.
          </div>
        ) : (
          <>
            <div className="hidden grid-cols-[6.5rem_1fr_11rem_7.5rem_7.5rem_1.5rem] items-center gap-4 border-b border-border bg-muted/40 px-5 py-2.5 text-xs font-medium text-muted-foreground md:grid">
              <span>Reference</span>
              <span>Title</span>
              <span>Category</span>
              <span>Submitted</span>
              <span>Status</span>
              <span className="sr-only">Open</span>
            </div>

            <ul className="divide-y divide-border">
              {complaints.map((complaint) => (
                <li key={complaint.id}>
                  <Link
                    to="/complaints/$complaintId"
                    params={{ complaintId: complaint.id }}
                    className="grid grid-cols-1 gap-2 px-4 py-4 transition-colors hover:bg-muted/50 md:grid-cols-[6.5rem_1fr_11rem_7.5rem_7.5rem_1.5rem] md:items-center md:gap-4 md:px-5"
                  >
                    <span className="font-mono text-xs text-muted-foreground">{complaint.id}</span>
                    <span className="truncate text-sm font-medium text-foreground">
                      {complaint.title}
                    </span>
                    <span className="text-xs text-muted-foreground md:text-sm">
                      {complaint.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDisplayDate(complaint.submittedAt)}
                    </span>
                    <div>
                      <StatusBadge status={complaint.status} />
                    </div>
                    <ChevronRight
                      className="hidden h-4 w-4 text-muted-foreground md:block"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
