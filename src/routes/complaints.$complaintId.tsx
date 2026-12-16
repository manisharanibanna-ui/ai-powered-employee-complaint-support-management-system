import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Check, FolderOpen, Hash } from "lucide-react";
import type { ReactElement } from "react";

import { useComplaints } from "@/components/complaints-provider";
import { StaffAiPilot } from "@/components/staff-ai-pilot";
import { StaffCategoryEditor } from "@/components/staff-category-editor";
import { StatusBadge } from "@/components/status-badge";
import { COMPLAINT_STATUSES, formatDisplayDate } from "@/lib/complaints";
import type { ComplaintStatus } from "@/lib/complaints";

export const Route = createFileRoute("/complaints/$complaintId")({
  head: () => ({
    meta: [
      { title: "Complaint Details · ABC Logistics" },
      {
        name: "description",
        content: "View ABC Logistics complaint information and current resolution status.",
      },
      { property: "og:title", content: "Complaint Details · ABC Logistics" },
      {
        property: "og:description",
        content: "View ABC Logistics complaint information and current resolution status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComplaintDetailsPage,
});

function getStatusStepIndex(status: ComplaintStatus): number {
  return COMPLAINT_STATUSES.indexOf(status);
}

function ComplaintDetailsPage(): ReactElement {
  const { complaintId } = Route.useParams();
  const { getComplaintById, isStaffView } = useComplaints();
  const complaint = getComplaintById(complaintId);

  if (complaint === undefined) {
    return (
      <div className="space-y-6">
        <Link
          to="/complaints"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Complaints
        </Link>
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <h1 className="text-xl font-semibold text-foreground">Complaint not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            No complaint with reference <span className="font-mono">{complaintId}</span> exists in
            this session.
          </p>
          <div className="mt-6">
            <Link
              to="/complaints"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Return to Complaint List
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentStep = getStatusStepIndex(complaint.status);

  return (
    <div className="space-y-6">
      <Link
        to="/complaints"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Complaints
      </Link>

      <article className="space-y-6 rounded-lg border border-border bg-card p-5 sm:p-7">
        <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-mono font-medium text-foreground">
                <Hash className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                {complaint.id}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {complaint.category}
              </span>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {complaint.title}
            </h1>
          </div>
          <div className="shrink-0">
            <StatusBadge status={complaint.status} />
          </div>
        </header>

        <section aria-label="Status progress" className="space-y-3">
          <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Status Progress
          </h2>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {COMPLAINT_STATUSES.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              return (
                <li
                  key={step}
                  className={`flex items-center gap-3 rounded-md border px-3.5 py-3 ${
                    isCurrent
                      ? "border-primary bg-accent/60"
                      : isCompleted
                        ? "border-border bg-muted/40"
                        : "border-border bg-card opacity-60"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      isCompleted || isCurrent
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      String(index + 1)
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">{step}</p>
                    <p className="text-xs text-muted-foreground">
                      {isCurrent ? "Current stage" : isCompleted ? "Completed" : "Upcoming"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-label="Complaint description" className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Description
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
            {complaint.description}
          </p>
        </section>

        <dl className="grid grid-cols-1 gap-4 border-t border-border pt-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Category</dt>
            <dd className="mt-1 font-medium text-foreground">{complaint.category}</dd>
            {complaint.originalCategory === undefined ? null : (
              <dd className="mt-0.5 text-xs text-muted-foreground">
                Updated by staff · originally {complaint.originalCategory}
              </dd>
            )}
          </div>
          <div>
            <dt className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Submitted On
            </dt>
            <dd className="mt-1 font-medium text-foreground">
              {formatDisplayDate(complaint.submittedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Last Updated</dt>
            <dd className="mt-1 font-medium text-foreground">
              {formatDisplayDate(complaint.lastUpdatedAt)}
            </dd>
          </div>
        </dl>
      </article>

      {isStaffView ? (
        <>
          <StaffCategoryEditor key={`category-${complaint.id}`} complaint={complaint} />
          <StaffAiPilot key={complaint.id} complaint={complaint} />
        </>
      ) : (
        <aside className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Staff tools:</span> category editing and AI
          pilot reviewer controls are available through the clearly labelled Staff demo view.
        </aside>
      )}
    </div>
  );
}
