import { describe, expect, it } from "vitest";

import {
  createApprovedResponse,
  createPendingClassification,
  generateDemonstrationResponse,
  suggestComplaintCategory,
} from "@/lib/ai-pilot";
import {
  SAMPLE_COMPLAINTS,
  applyStaffCategoryChange,
  complaintListSchema,
  generateNextComplaintId,
  getComplaintStats,
  submitComplaintSchema,
} from "@/lib/complaints";

describe("Complaint domain rules", () => {
  it("computes counts across Submitted, In Progress, and Resolved statuses", () => {
    const stats = getComplaintStats(SAMPLE_COMPLAINTS);

    expect(stats.total).toBe(7);
    expect(stats.submitted).toBe(4);
    expect(stats.inProgress).toBe(2);
    expect(stats.resolved).toBe(1);
  });

  it("rejects empty or too-short complaint submissions", () => {
    const result = submitComplaintSchema.safeParse({
      title: "  ",
      category: "",
      description: "Too short",
    });

    expect(result.success).toBe(false);
  });

  it("accepts a valid complaint submission", () => {
    const result = submitComplaintSchema.safeParse({
      title: "Badge reader at main entrance fails intermittently",
      category: "Facilities & Safety",
      description: "The north lobby badge reader requires three or four taps to unlock the door.",
    });

    expect(result.success).toBe(true);
  });

  it("generates the next sequential complaint ID", () => {
    expect(generateNextComplaintId(SAMPLE_COMPLAINTS)).toBe("CMP-1008");
  });

  it("suggests IT & Equipment for a logistics scanner issue with confidence", () => {
    const suggestion = suggestComplaintCategory(
      "The handheld scanner and warehouse management system lose network connection during loading.",
    );

    expect(suggestion.category).toBe("IT & Equipment");
    expect(suggestion.confidence).toBeGreaterThanOrEqual(70);
  });

  it("keeps a low-confidence category suggestion pending staff review", () => {
    const suggestion = suggestComplaintCategory("Please look into this concern at our site.");
    const review = createPendingClassification(suggestion);

    expect(suggestion.confidence).toBeLessThan(70);
    expect(review.reviewStatus).toBe("Pending review");
    expect(review.finalCategory).toBeNull();
  });

  it("saves an approved response as not sent", () => {
    const response = createApprovedResponse(
      "  A depot coordinator will review Bay 4.  ",
      "AI-generated draft",
      "2026-12-08T05:21:00.000Z",
    );

    expect(response.text).toBe("A depot coordinator will review Bay 4.");
    expect(response.status).toBe("Approved");
    expect(response.deliveryStatus).toBe("Not sent");
  });

  it("builds a demonstration draft from the original complaint reference", () => {
    const complaint = SAMPLE_COMPLAINTS.find((item) => item.id === "CMP-1004");
    expect(complaint).toBeDefined();
    if (complaint === undefined) {
      return;
    }

    const draft = generateDemonstrationResponse(complaint);

    expect(draft).toContain("CMP-1004");
    expect(draft).toContain("dock leveller");
    expect(draft).toContain("facilities and safety team");
  });

  it("accepts existing complaint records without AI pilot fields", () => {
    expect(complaintListSchema.safeParse(SAMPLE_COMPLAINTS).success).toBe(true);
    expect(
      SAMPLE_COMPLAINTS.every((complaint) => complaint.classificationReview === undefined),
    ).toBe(true);
  });

  it("saves a staff category change and keeps the originally submitted category", () => {
    const complaint = SAMPLE_COMPLAINTS.find((item) => item.id === "CMP-1005");
    expect(complaint).toBeDefined();
    if (complaint === undefined) {
      return;
    }

    const first = applyStaffCategoryChange(complaint, "Facilities & Safety", "2026-12-16");
    const second = applyStaffCategoryChange(first, "Workplace Environment", "2026-12-17");

    expect(first.category).toBe("Facilities & Safety");
    expect(second.category).toBe("Workplace Environment");
    expect(second.originalCategory).toBe("IT & Equipment");
    expect(second.lastUpdatedAt).toBe("2026-12-17");
    expect(second.status).toBe(complaint.status);
    expect(second.description).toBe(complaint.description);
  });

  it("leaves a complaint unchanged when staff keep the same category", () => {
    const complaint = SAMPLE_COMPLAINTS.find((item) => item.id === "CMP-1004");
    expect(complaint).toBeDefined();
    if (complaint === undefined) {
      return;
    }

    expect(applyStaffCategoryChange(complaint, complaint.category, "2026-12-16")).toBe(complaint);
  });
});
