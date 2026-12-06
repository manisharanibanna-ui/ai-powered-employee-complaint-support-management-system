import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { toast } from "sonner";

import { useComplaints } from "@/components/complaints-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  COMPLAINT_CATEGORIES,
  submitComplaintSchema,
} from "@/lib/complaints";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit Complaint · DeskLine Complaint Portal" },
      {
        name: "description",
        content: "Record a new employee complaint with title, category, and description.",
      },
      { property: "og:title", content: "Submit Complaint · DeskLine Complaint Portal" },
      {
        property: "og:description",
        content: "Record a new employee complaint with title, category, and description.",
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
    const created = addComplaint(parsed.data);
    toast.success(`Complaint ${created.id} submitted.`);
    void navigate({
      to: "/complaints/$complaintId",
      params: { complaintId: created.id },
    });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Submit a Complaint
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Provide a clear summary of your workplace issue so it can be recorded and tracked.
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
            placeholder="e.g. Flickering overhead lighting in Conference Room B"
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
              if (errors.description !== null) {
                setErrors((prev) => ({ ...prev, description: null }));
              }
            }}
            placeholder="Describe what happened, where it occurred, and any relevant dates."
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