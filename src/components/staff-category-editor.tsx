import { CheckCircle2, Tags } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";

import { useComplaints } from "@/components/complaints-provider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { COMPLAINT_CATEGORIES, getOriginalCategory, isComplaintCategory } from "@/lib/complaints";
import type { Complaint, ComplaintCategory } from "@/lib/complaints";

const SELECT_CLASS_NAME =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

export function StaffCategoryEditor({ complaint }: { complaint: Complaint }): ReactElement {
  const { updateComplaintCategory } = useComplaints();
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory>(complaint.category);
  const isUnchanged = selectedCategory === complaint.category;

  function handleSave(): void {
    if (isUnchanged) {
      return;
    }
    updateComplaintCategory(complaint.id, selectedCategory);
    toast.success(`Category for ${complaint.id} updated to ${selectedCategory}.`);
  }

  return (
    <section
      aria-labelledby="staff-category-heading"
      className="space-y-4 rounded-lg border border-primary/30 bg-card p-5 sm:p-7"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Tags className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 id="staff-category-heading" className="text-lg font-semibold text-foreground">
            Edit complaint category
          </h2>
          <span className="rounded-full border border-primary/30 bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            Staff demo
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          Authorised staff can correct the category. The change is shown on the complaint details
          and list. Originally submitted as{" "}
          <span className="font-medium">{getOriginalCategory(complaint)}</span>.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="space-y-2">
          <Label htmlFor="staff-edit-category">Complaint category</Label>
          <select
            id="staff-edit-category"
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
        <Button type="button" onClick={handleSave} disabled={isUnchanged}>
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Save category
        </Button>
      </div>
    </section>
  );
}
