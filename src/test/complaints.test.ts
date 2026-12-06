import { describe, expect, it } from "vitest";

import {
  SAMPLE_COMPLAINTS,
  generateNextComplaintId,
  getComplaintStats,
  submitComplaintSchema,
} from "@/lib/complaints";

describe("Complaint domain rules", () => {
  it("computes counts across Submitted, In Progress, and Resolved statuses", () => {
    const stats = getComplaintStats(SAMPLE_COMPLAINTS);

    expect(stats.total).toBe(4);
    expect(stats.submitted).toBe(1);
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
    expect(generateNextComplaintId(SAMPLE_COMPLAINTS)).toBe("CMP-1005");
  });
});