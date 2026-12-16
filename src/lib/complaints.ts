import { z } from "zod";

export const COMPLAINT_STATUSES = ["Submitted", "In Progress", "Resolved"] as const;

export type ComplaintStatus = (typeof COMPLAINT_STATUSES)[number];

export const COMPLAINT_CATEGORIES = [
  "Workplace Environment",
  "IT & Equipment",
  "Payroll & Benefits",
  "HR & Policy",
  "Facilities & Safety",
] as const;

export type ComplaintCategory = (typeof COMPLAINT_CATEGORIES)[number];

export function isComplaintCategory(value: string): value is ComplaintCategory {
  return COMPLAINT_CATEGORIES.some((category) => category === value);
}

export const CLASSIFICATION_REVIEW_STATUSES = ["Pending review", "Approved"] as const;

export const classificationReviewSchema = z.object({
  suggestedCategory: z.enum(COMPLAINT_CATEGORIES).nullable(),
  confidence: z.number().min(0).max(100).nullable(),
  reviewStatus: z.enum(CLASSIFICATION_REVIEW_STATUSES),
  finalCategory: z.enum(COMPLAINT_CATEGORIES).nullable(),
  source: z.enum(["Demonstration AI", "Manual"]),
});

export type ClassificationReview = z.infer<typeof classificationReviewSchema>;

export const staffResponseSchema = z.object({
  text: z.string().min(1),
  source: z.enum(["AI-generated draft", "Manual response"]),
  status: z.literal("Approved"),
  deliveryStatus: z.literal("Not sent"),
  approvedAt: z.string().min(1),
});

export type StaffResponse = z.infer<typeof staffResponseSchema>;
export type StaffResponseSource = StaffResponse["source"];

export const complaintSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.enum(COMPLAINT_CATEGORIES),
  description: z.string().min(1),
  status: z.enum(COMPLAINT_STATUSES),
  submittedAt: z.string().min(1),
  lastUpdatedAt: z.string().min(1),
  department: z.string().min(1),
  originalCategory: z.enum(COMPLAINT_CATEGORIES).optional(),
  classificationReview: classificationReviewSchema.optional(),
  staffResponse: staffResponseSchema.optional(),
});

export type Complaint = z.infer<typeof complaintSchema>;

export const complaintListSchema = z.array(complaintSchema);

export const submitComplaintSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters.")
    .max(120, "Title must be 120 characters or fewer."),
  category: z.enum(COMPLAINT_CATEGORIES, {
    message: "Please select a complaint category.",
  }),
  description: z
    .string()
    .trim()
    .min(15, "Description must be at least 15 characters.")
    .max(1500, "Description must be 1,500 characters or fewer."),
});

export type SubmitComplaintInput = z.infer<typeof submitComplaintSchema>;

export interface ComplaintStats {
  total: number;
  submitted: number;
  inProgress: number;
  resolved: number;
}

export const SAMPLE_COMPLAINTS: Array<Complaint> = [
  {
    id: "CMP-1007",
    title: "Damaged warehouse storage rack",
    category: "Facilities & Safety",
    description:
      "Synthetic demonstration record. The original description was not available when this record was added to the built-in sample data.",
    status: "Submitted",
    submittedAt: "2026-12-08",
    lastUpdatedAt: "2026-12-08",
    department: "ABC Logistics Employee Self-Service",
  },
  {
    id: "CMP-1006",
    title: "Reject an incomplete complaint",
    category: "IT & Equipment",
    description:
      "Several keys on my laptop keyboard are not responding while typing. This is affecting my daily work and productivity.",
    status: "Submitted",
    submittedAt: "2026-12-08",
    lastUpdatedAt: "2026-12-08",
    department: "ABC Logistics Employee Self-Service",
  },
  {
    id: "CMP-1005",
    title: "Delayed delivery of warehouse equipment",
    category: "IT & Equipment",
    description:
      "The scheduled delivery of replacement warehouse equipment has been delayed, affecting daily depot operations.",
    status: "Submitted",
    submittedAt: "2026-12-08",
    lastUpdatedAt: "2026-12-08",
    department: "ABC Logistics Employee Self-Service",
  },
  {
    id: "CMP-1004",
    title: "Damaged dock leveller at Bay 4 in Birmingham depot",
    category: "Facilities & Safety",
    description:
      "The dock leveller at Bay 4 has a damaged hydraulic hinge and cannot sit flush with incoming trailers. Loading was paused after the night-shift supervisor inspected the bay.",
    status: "Submitted",
    submittedAt: "2026-12-05",
    lastUpdatedAt: "2026-12-05",
    department: "Birmingham Depot Operations",
  },
  {
    id: "CMP-1003",
    title: "Handheld scanner disconnects during trailer loading",
    category: "IT & Equipment",
    description:
      "My handheld scanner loses its Wi-Fi connection several times during each trailer load. Parcel scans then fail to reach the warehouse management system until the device restarts.",
    status: "In Progress",
    submittedAt: "2026-12-02",
    lastUpdatedAt: "2026-12-04",
    department: "Parcel Operations",
  },
  {
    id: "CMP-1002",
    title: "Weekend trunking overtime missing from November payslip",
    category: "Payroll & Benefits",
    description:
      "Six approved weekend trunking hours from November 21 do not appear on my latest payslip. My transport manager approved the driver hours before the payroll cut-off.",
    status: "In Progress",
    submittedAt: "2026-11-28",
    lastUpdatedAt: "2026-12-03",
    department: "Linehaul Drivers",
  },
  {
    id: "CMP-1001",
    title: "Excessive noise beside the drivers’ rest area",
    category: "Workplace Environment",
    description:
      "Frequent loading team briefings outside the drivers’ rest area disrupt statutory breaks between trunking shifts. A separate briefing space was requested from depot management.",
    status: "Resolved",
    submittedAt: "2026-11-19",
    lastUpdatedAt: "2026-11-26",
    department: "Driver Services",
  },
];

export function getComplaintStats(complaints: ReadonlyArray<Complaint>): ComplaintStats {
  let submitted = 0;
  let inProgress = 0;
  let resolved = 0;

  for (const item of complaints) {
    if (item.status === "Submitted") {
      submitted += 1;
    } else if (item.status === "In Progress") {
      inProgress += 1;
    } else {
      resolved += 1;
    }
  }

  return {
    total: complaints.length,
    submitted,
    inProgress,
    resolved,
  };
}

export function getOriginalCategory(complaint: Complaint): ComplaintCategory {
  return complaint.originalCategory ?? complaint.category;
}

export function applyStaffCategoryChange(
  complaint: Complaint,
  category: ComplaintCategory,
  today: string,
): Complaint {
  if (complaint.category === category) {
    return complaint;
  }
  return {
    ...complaint,
    category,
    originalCategory: getOriginalCategory(complaint),
    lastUpdatedAt: today,
  };
}

export function generateNextComplaintId(complaints: ReadonlyArray<Complaint>): string {
  let highest = 1000;
  for (const item of complaints) {
    const numericPart = Math.trunc(Number(item.id.replace("CMP-", "")));
    if (!Number.isNaN(numericPart) && numericPart > highest) {
      highest = numericPart;
    }
  }
  return `CMP-${String(highest + 1)}`;
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
