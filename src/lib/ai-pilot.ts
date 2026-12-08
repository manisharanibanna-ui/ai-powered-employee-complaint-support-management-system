import { COMPLAINT_CATEGORIES } from "@/lib/complaints";
import type {
  ClassificationReview,
  Complaint,
  ComplaintCategory,
  StaffResponse,
  StaffResponseSource,
} from "@/lib/complaints";

export const LOW_CONFIDENCE_THRESHOLD = 70;

export interface AiCategorySuggestion {
  category: ComplaintCategory;
  confidence: number;
}

const CATEGORY_KEYWORDS: Record<ComplaintCategory, ReadonlyArray<string>> = {
  "Workplace Environment": [
    "noise",
    "noisy",
    "rest area",
    "break room",
    "restroom",
    "temperature",
    "heating",
    "air conditioning",
    "canteen",
    "parking",
    "smoking",
  ],
  "IT & Equipment": [
    "scanner",
    "computer",
    "software",
    "login",
    "password",
    "wifi",
    "wi-fi",
    "network",
    "printer",
    "monitor",
    "docking",
    "tms",
    "wms",
    "app",
    "handheld",
    "device",
    "screen",
  ],
  "Payroll & Benefits": [
    "payslip",
    "payroll",
    "overtime",
    "salary",
    "wage",
    "wages",
    "bonus",
    "allowance",
    "mileage",
    "expenses",
    "holiday pay",
    "pension",
    "tax",
    "shift premium",
  ],
  "HR & Policy": [
    "policy",
    "training",
    "rota",
    "roster",
    "annual leave",
    "holiday request",
    "manager",
    "supervisor",
    "bullying",
    "harassment",
    "recruitment",
    "induction",
    "performance",
    "grievance",
    "contract",
  ],
  "Facilities & Safety": [
    "loading bay",
    "dock",
    "leveller",
    "trailer",
    "warehouse",
    "yard",
    "forklift",
    "pallet",
    "shutter",
    "lighting",
    "leak",
    "roof",
    "door",
    "gate",
    "fence",
    "safety",
    "spill",
    "damaged",
    "pothole",
    "fire alarm",
    "cctv",
    "barrier",
    "depot",
  ],
};

const RESPONSE_TEAMS: Record<ComplaintCategory, string> = {
  "Workplace Environment": "the depot workplace support team",
  "IT & Equipment": "the ABC Logistics IT service desk",
  "Payroll & Benefits": "the ABC Logistics payroll team",
  "HR & Policy": "the ABC Logistics people team",
  "Facilities & Safety": "the depot facilities and safety team",
};

const RESPONSE_ACTIONS: Record<ComplaintCategory, string> = {
  "Workplace Environment":
    "A workplace coordinator will review the reported location and working conditions",
  "IT & Equipment":
    "A service desk analyst will assess the affected device or logistics system and arrange technical checks",
  "Payroll & Benefits":
    "A payroll specialist will compare the reported hours or allowances with the relevant pay records",
  "HR & Policy":
    "A people team representative will review the details against the applicable ABC Logistics policy",
  "Facilities & Safety":
    "A depot safety coordinator will inspect the reported area or equipment and assess any immediate risk",
};

export function suggestComplaintCategory(description: string): AiCategorySuggestion {
  const normalized = description.toLowerCase();
  const scores: Record<ComplaintCategory, number> = {
    "Workplace Environment": 0,
    "IT & Equipment": 0,
    "Payroll & Benefits": 0,
    "HR & Policy": 0,
    "Facilities & Safety": 0,
  };

  for (const category of COMPLAINT_CATEGORIES) {
    for (const keyword of CATEGORY_KEYWORDS[category]) {
      if (normalized.includes(keyword)) {
        scores[category] += 1;
      }
    }
  }

  let bestCategory: ComplaintCategory = "HR & Policy";
  let bestScore = 0;
  let runnerUpScore = 0;

  for (const category of COMPLAINT_CATEGORIES) {
    const score = scores[category];
    if (score > bestScore) {
      runnerUpScore = bestScore;
      bestScore = score;
      bestCategory = category;
    } else if (score > runnerUpScore) {
      runnerUpScore = score;
    }
  }

  const confidence =
    bestScore === 0 ? 30 : Math.max(45, Math.min(96, 58 + bestScore * 11 - runnerUpScore * 7));

  return { category: bestCategory, confidence };
}

export function createPendingClassification(
  suggestion: AiCategorySuggestion,
): ClassificationReview {
  return {
    suggestedCategory: suggestion.category,
    confidence: suggestion.confidence,
    reviewStatus: "Pending review",
    finalCategory: null,
    source: "Demonstration AI",
  };
}

export function createApprovedResponse(
  text: string,
  source: StaffResponseSource,
  approvedAt: string,
): StaffResponse {
  return {
    text: text.trim(),
    source,
    status: "Approved",
    deliveryStatus: "Not sent",
    approvedAt,
  };
}

export function generateDemonstrationResponse(complaint: Complaint): string {
  if (complaint.description.trim().length < 15 || complaint.title.trim().length < 5) {
    throw new Error("Insufficient complaint detail for a demonstration response.");
  }

  return `Thank you for reporting “${complaint.title}”. ABC Logistics has registered ${complaint.id} for review by ${RESPONSE_TEAMS[complaint.category]}. ${RESPONSE_ACTIONS[complaint.category]}. The original complaint details will be retained, and any progress will be recorded against this reference.`;
}
