import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { toast } from "sonner";

import {
  LOW_CONFIDENCE_THRESHOLD,
  createPendingClassification,
  suggestComplaintCategory,
} from "@/lib/ai-pilot";
import type { AiCategorySuggestion } from "@/lib/ai-pilot";
import { useComplaints } from "@/components/complaints-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COMPLAINT_CATEGORIES, submitComplaintSchema } from "@/lib/complaints";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit Complaint · ABC Logistics" },
      {
        name: "description",
        content: "Record an ABC Logistics complaint with a category and full description.",
      },
      { property: "og:title", content: "Submit Complaint · ABC Logistics" },
      {
        property: "og:description",
        content: "Record an ABC Logistics complaint with a category and full description.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubmitComplaintPage,
});

interface FormErrors {
  title: string | null;
  category: string | null;
  description: string | null;
}

const EMPTY_ERRORS: FormErrors = {
  title: null,
  category: null,
  description: null,
};

function SubmitComplaintPage(): ReactElement {
  const { addComplaint } = useComplaints();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);
  const [categorySuggestion, setCategorySuggestion] = useState<AiCategorySuggestion | null>(null);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();

    const parsed = submitComplaintSchema.safeParse({
      title,
      category,
      description,
    });

    if (!parsed.success) {
      const fieldErrors: FormErrors = {
        title: null,
        category: null,
        description: null,
      };
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "title" && fieldErrors.title === null) {
          fieldErrors.title = issue.message;
        } else if (field === "category" && fieldErrors.category === null) {
          fieldErrors.category = issue.message;
        } else if (field === "description" && fieldErrors.description === null) {
          fieldErrors.description = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors(EMPTY_ERRORS);
    const created = addComplaint(
      parsed.data,
      categorySuggestion === null ? undefined : createPendingClassification(categorySuggestion),
    );
    toast.success(`Complaint ${created.id} submitted.`);
    void navigate({
      to: "/complaints/$complaintId",
      params: { complaintId: created.id },
    });
  }

  function handleSuggestCategory(): void {
    setAiMessage(null);
    if (description.trim().length < 15) {
      setAiMessage(
        "AI assistance is unavailable until a fuller description is entered. You can select a category manually.",
      );
      return;
    }

    try {
      setCategorySuggestion(suggestComplaintCategory(description));
    } catch {
      setCategorySuggestion(null);
      setAiMessage(
        "AI assistance is currently unavailable. You can still select a category and submit manually.",
      );
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Submit a Complaint
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Provide a clear summary of your ABC Logistics workplace issue so it can be recorded and
          tracked.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-lg border border-border bg-card p-5 sm:p-7"
      >
        <div className="space-y-2">
          <Label htmlFor="complaint-title">Complaint Title</Label>
          <Input
            id="complaint-title"
            name="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (errors.title !== null) {
                setErrors((prev) => ({ ...prev, title: null }));
              }
            }}
            placeholder="e.g. Faulty handheld scanner at Coventry loading bay 6"
            aria-invalid={errors.title !== null}
            aria-describedby={errors.title === null ? undefined : "title-error"}
            maxLength={120}
          />
          {errors.title === null ? null : (
            <p id="title-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.title}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="complaint-category">Category</Label>
          <select
            id="complaint-category"
            name="category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              if (errors.category !== null) {
                setErrors((prev) => ({ ...prev, category: null }));
              }
            }}
            aria-invalid={errors.category !== null}
            aria-describedby={errors.category === null ? undefined : "category-error"}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <option value="">Select a category...</option>
            {COMPLAINT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.category === null ? null : (
            <p id="category-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.category}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="complaint-description">Description</Label>
          <Textarea
            id="complaint-description"
            name="description"
            rows={5}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setCategorySuggestion(null);
              setAiMessage(null);
              if (errors.description !== null) {
                setErrors((prev) => ({ ...prev, description: null }));
              }
            }}
            placeholder="Describe the depot, route, shipment equipment, or pay issue and relevant dates."
            aria-invalid={errors.description !== null}
            aria-describedby={errors.description === null ? undefined : "description-error"}
            maxLength={1500}
          />
          {errors.description === null ? (
            <p className="text-xs text-muted-foreground">
              Minimum 15 characters. Your complaint will be recorded with status Submitted.
            </p>
          ) : (
            <p id="description-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.description}
            </p>
          )}
        </div>

        <section
          aria-labelledby="ai-category-heading"
          className="space-y-3 rounded-md border border-primary/30 bg-muted/30 p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="ai-category-heading" className="text-sm font-semibold text-foreground">
                  Optional AI category assistance
                </h2>
                <span className="rounded-full border border-primary/30 bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  Demonstration
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                No live AI model is connected. Any suggestion remains pending staff review.
              </p>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={handleSuggestCategory}>
              Suggest category
            </Button>
          </div>

          {categorySuggestion === null ? null : (
            <div className="rounded-md border border-border bg-card p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">{categorySuggestion.category}</p>
                <span className="text-sm font-semibold text-primary">
                  {categorySuggestion.confidence}% confidence
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Demonstration suggestion · Pending staff review · Not finalized
              </p>
              {categorySuggestion.confidence < LOW_CONFIDENCE_THRESHOLD ? (
                <p className="mt-2 text-xs font-medium text-status-progress">
                  Low confidence: staff must review this suggestion; it will not finalize
                  automatically.
                </p>
              ) : null}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="mt-2 px-0"
                onClick={() => {
                  setCategory(categorySuggestion.category);
                  setErrors((prev) => ({ ...prev, category: null }));
                }}
              >
                Use suggested category
              </Button>
            </div>
          )}

          {aiMessage === null ? null : (
            <p
              role="alert"
              className="rounded-md border border-status-progress-border bg-status-progress-bg p-3 text-xs text-status-progress"
            >
              {aiMessage}
            </p>
          )}
        </section>

        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" asChild>
            <Link to="/complaints">Cancel</Link>
          </Button>
          <Button type="submit">Submit Complaint</Button>
        </div>
      </form>
    </div>
  );
}
