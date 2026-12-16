import { AlertCircle, CheckCircle2, PenLine, Sparkles } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";

import {
  LOW_CONFIDENCE_THRESHOLD,
  generateDemonstrationResponse,
  suggestComplaintCategory,
} from "@/lib/ai-pilot";
import { useComplaints } from "@/components/complaints-provider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COMPLAINT_CATEGORIES, getOriginalCategory, isComplaintCategory } from "@/lib/complaints";
import type { Complaint, ComplaintCategory, StaffResponseSource } from "@/lib/complaints";

const SELECT_CLASS_NAME =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

export function StaffAiPilot({ complaint }: { complaint: Complaint }): ReactElement {
  const { saveClassificationSuggestion, reviewClassification, saveApprovedResponse } =
    useComplaints();
  const classification = complaint.classificationReview;
  const savedResponse = complaint.staffResponse;

  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory>(
    classification?.finalCategory ?? classification?.suggestedCategory ?? complaint.category,
  );
  const [classificationError, setClassificationError] = useState<string | null>(null);
  const [responseText, setResponseText] = useState(savedResponse?.text ?? "");
  const [responseSource, setResponseSource] = useState<StaffResponseSource>(
    savedResponse?.source ?? "Manual response",
  );
  const [responseEdited, setResponseEdited] = useState(false);
  const [responseError, setResponseError] = useState<string | null>(null);

  const isLowConfidence =
    classification?.confidence !== null &&
    classification?.confidence !== undefined &&
    classification.confidence < LOW_CONFIDENCE_THRESHOLD;
  const responseIsApproved =
    savedResponse !== undefined && !responseEdited && savedResponse.text === responseText.trim();

  function handleGenerateClassification(): void {
    setClassificationError(null);
    if (complaint.description.trim().length < 15) {
      setClassificationError(
        "AI assistance is unavailable because the complaint has too little detail. Select a category manually below.",
      );
      return;
    }
    try {
      const suggestion = suggestComplaintCategory(complaint.description);
      saveClassificationSuggestion(complaint.id, suggestion);
      setSelectedCategory(suggestion.category);
      toast.success("Demonstration category suggestion saved for staff review.");
    } catch {
      setClassificationError(
        "AI assistance is unavailable for this complaint. Select a category manually below.",
      );
    }
  }

  function handleApproveClassification(): void {
    reviewClassification(complaint.id, selectedCategory);
    toast.success("Staff-reviewed category approved. Original complaint details were preserved.");
  }

  function handleGenerateResponse(): void {
    setResponseError(null);
    try {
      const draft = generateDemonstrationResponse(complaint);
      setResponseText(draft);
      setResponseSource("AI-generated draft");
      setResponseEdited(true);
    } catch {
      setResponseError(
        "AI assistance is unavailable for this complaint. You can still write and approve a response manually.",
      );
    }
  }

  function handleWriteManually(): void {
    setResponseText("");
    setResponseSource("Manual response");
    setResponseEdited(true);
    setResponseError(null);
  }

  function handleApproveResponse(): void {
    const trimmed = responseText.trim();
    if (trimmed.length === 0) {
      setResponseError("Write or generate a response before approving it.");
      return;
    }
    saveApprovedResponse(complaint.id, trimmed, responseSource);
    setResponseText(trimmed);
    setResponseEdited(false);
    setResponseError(null);
    toast.success("Response approved and saved. It has not been sent.");
  }

  return (
    <section
      aria-labelledby="staff-ai-pilot-heading"
      className="space-y-6 rounded-lg border border-primary/30 bg-card p-5 sm:p-7"
    >
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2 id="staff-ai-pilot-heading" className="text-lg font-semibold text-foreground">
              Staff AI pilot
            </h2>
            <span className="rounded-full border border-primary/30 bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
              Demonstration only
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Demo staff reviewer view. No live AI model is connected. Suggestions require human
            review, and no response is ever sent automatically.
          </p>
        </div>
      </header>

      <section aria-labelledby="classification-heading" className="space-y-4">
        <div>
          <h3 id="classification-heading" className="text-sm font-semibold text-foreground">
            AI-assisted complaint classification
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Original submitted category:{" "}
            <span className="font-medium">{getOriginalCategory(complaint)}</span>
          </p>
        </div>

        {classification?.suggestedCategory === null ||
        classification?.suggestedCategory === undefined ? (
          <p className="rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
            No AI suggestion has been generated. Choose a category manually or request a
            demonstration suggestion.
          </p>
        ) : (
          <div className="space-y-2 rounded-md border border-border bg-muted/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                Suggested category: {classification.suggestedCategory}
              </p>
              <span className="text-sm font-semibold text-primary">
                {classification.confidence ?? 0}% confidence
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Demonstration confidence, not a live model score. Status:{" "}
              {classification.reviewStatus}.
            </p>
            {isLowConfidence ? (
              <p className="flex items-start gap-2 text-xs font-medium text-status-progress">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Low confidence: this suggestion will not be finalized automatically. Staff must
                review the category.
              </p>
            ) : null}
            {classification.reviewStatus === "Approved" && classification.finalCategory !== null ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-status-resolved">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Staff-approved classification: {classification.finalCategory}
              </p>
            ) : null}
          </div>
        )}

        {classificationError === null ? null : (
          <p
            role="alert"
            className="rounded-md border border-status-progress-border bg-status-progress-bg p-3 text-xs text-status-progress"
          >
            {classificationError}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="space-y-2">
            <Label htmlFor="staff-reviewed-category">Staff reviewed category</Label>
            <select
              id="staff-reviewed-category"
              value={selectedCategory}
              onChange={(event) => {
                if (isComplaintCategory(event.target.value)) {
                  setSelectedCategory(event.target.value);
                }
              }}
              className={SELECT_CLASS_NAME}
            >
              {COMPLAINT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <Button type="button" variant="outline" onClick={handleGenerateClassification}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Generate suggestion
          </Button>
        </div>
        <div className="flex justify-end">
          <Button type="button" onClick={handleApproveClassification}>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {classification?.reviewStatus === "Approved"
              ? "Save reviewed category"
              : "Approve classification"}
          </Button>
        </div>
      </section>

      <section aria-labelledby="response-heading" className="space-y-4 border-t border-border pt-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 id="response-heading" className="text-sm font-semibold text-foreground">
              AI-assisted response drafting
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Edit the draft, then explicitly approve it to save. Saving never sends the response.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleWriteManually}>
              <PenLine className="h-4 w-4" aria-hidden="true" />
              Write manually
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={handleGenerateResponse}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Generate AI draft
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="staff-response-draft">Staff response</Label>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                responseIsApproved
                  ? "border-status-resolved-border bg-status-resolved-bg text-status-resolved"
                  : "border-status-progress-border bg-status-progress-bg text-status-progress"
              }`}
            >
              {responseIsApproved
                ? "Approved and saved · Not sent"
                : `${responseSource} · Unapproved`}
            </span>
          </div>
          <Textarea
            id="staff-response-draft"
            rows={7}
            value={responseText}
            onChange={(event) => {
              setResponseText(event.target.value);
              setResponseEdited(true);
              setResponseError(null);
            }}
            placeholder="Write a manual response or generate a labelled demonstration draft."
            maxLength={3000}
          />
          <p className="text-xs text-muted-foreground">
            {responseSource === "AI-generated draft"
              ? "AI-generated demonstration draft. Staff edits and approval are required before saving."
              : "Manual response. Staff approval is required before saving."}
          </p>
        </div>

        {responseError === null ? null : (
          <p
            role="alert"
            className="rounded-md border border-status-progress-border bg-status-progress-bg p-3 text-xs text-status-progress"
          >
            {responseError}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="button" onClick={handleApproveResponse}>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Approve &amp; save response
          </Button>
        </div>
      </section>
    </section>
  );
}
