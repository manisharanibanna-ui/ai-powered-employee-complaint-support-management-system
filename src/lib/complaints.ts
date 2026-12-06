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

export const complaintSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.enum(COMPLAINT_CATEGORIES),
  description: z.string().min(1),
  status: z.enum(COMPLAINT_STATUSES),
  submittedAt: z.string().min(1),
  lastUpdatedAt: z.string().min(1),
  department: z.string().min(1),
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
    id: "CMP-1004",
    title: "Broken air conditioning on 3rd floor east wing",
    category: "Facilities & Safety",
    description:
      "The ventilation unit near desks 3E-10 through 3E-22 has been blowing warm air since Monday morning, making afternoon work uncomfortable.",
    status: "Submitted",
    submittedAt: "2026-12-05",
    lastUpdatedAt: "2026-12-05",
    department: "Operations",
  },
  {
    id: "CMP-1003",
    title: "Monitor docking station intermittently disconnects",
    category: "IT & Equipment",
    description:
      "My USB-C dock drops both external displays and wired network several times a day during video meetings, requiring a full cable reset.",
    status: "In Progress",
    submittedAt: "2026-12-02",
    lastUpdatedAt: "2026-12-04",
    department: "Product Engineering",
  },
  {
    id: "CMP-1002",
    title: "Overtime hours missing from November payslip",
    category: "Payroll & Benefits",
    description:
      "Six approved weekend support hours from November 21 do not appear on the latest statement. Manager approval was submitted on time.",
    status: "In Progress",
    submittedAt: "2026-11-28",
    lastUpdatedAt: "2026-12-03",
    department: "Customer Support",
  },
  {
    id: "CMP-1001",
    title: "Excessive noise near quiet focus zone",
    category: "Workplace Environment",
    description:
      "Frequent impromptu stand-ups outside the north quiet zone disrupt focused work. Clear signage and an alternate huddle area were requested.",
    status: "Resolved",
    submittedAt: "2026-11-19",
    lastUpdatedAt: "2026-11-26",
    department: "Design",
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