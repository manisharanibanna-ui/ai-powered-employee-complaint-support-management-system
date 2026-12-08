import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, FileText, Inbox } from "lucide-react";
import type { ReactElement } from "react";

import { useComplaints } from "@/components/complaints-provider";
import { StatusBadge } from "@/components/status-badge";
import { formatDisplayDate, getComplaintStats } from "@/lib/complaints";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · ABC Logistics Complaint Handling System" },
      {
        name: "description",
        content: "Overview of ABC Logistics employee complaints and recent submissions.",
      },
      { property: "og:title", content: "Dashboard · ABC Logistics Complaint Handling System" },
      {
        property: "og:description",
        content: "Overview of ABC Logistics employee complaints and recent submissions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage(): ReactElement {
  const { complaints } = useComplaints();
  const stats = getComplaintStats(complaints);
  const recentComplaints = complaints.slice(0, 4);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-primary uppercase">
            Employee Support Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Complaint Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your submitted depot, transport, and workplace issues and review their progress.
          </p>
        </div>
        <Link
          to="/submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Submit New Complaint
        </Link>
      </section>

      <section
        aria-label="Complaint statistics"
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Total Complaints</span>
            <FileText className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">{stats.total}</p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between text-status-submitted">
            <span className="text-xs font-medium">Submitted</span>
            <Inbox className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">
            {stats.submitted}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between text-status-progress">
            <span className="text-xs font-medium">In Progress</span>
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">
            {stats.inProgress}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between text-status-resolved">
            <span className="text-xs font-medium">Resolved</span>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">
            {stats.resolved}
          </p>
        </div>
      </section>

      <section aria-labelledby="recent-complaints-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="recent-complaints-heading" className="text-lg font-semibold text-foreground">
            Recent Complaints
          </h2>
          <Link
            to="/complaints"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all complaints
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-lg border border-border bg-card">
          {recentComplaints.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No complaints have been submitted yet.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {recentComplaints.map((complaint) => (
                <li key={complaint.id}>
                  <Link
                    to="/complaints/$complaintId"
                    params={{ complaintId: complaint.id }}
                    className="flex flex-col gap-2 px-4 py-3.5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                          {complaint.id}
                        </span>
                        <span className="text-xs text-muted-foreground">·</span>
                        <span className="text-xs font-medium text-muted-foreground">
                          {complaint.category}
                        </span>
                      </div>
                      <p className="truncate text-sm font-medium text-foreground">
                        {complaint.title}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                      <span className="text-xs text-muted-foreground">
                        {formatDisplayDate(complaint.submittedAt)}
                      </span>
                      <StatusBadge status={complaint.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
