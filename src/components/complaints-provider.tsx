import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { createApprovedResponse, createPendingClassification } from "@/lib/ai-pilot";
import type { AiCategorySuggestion } from "@/lib/ai-pilot";
import {
  SAMPLE_COMPLAINTS,
  applyStaffCategoryChange,
  complaintListSchema,
  generateNextComplaintId,
} from "@/lib/complaints";
import type {
  ClassificationReview,
  Complaint,
  ComplaintCategory,
  StaffResponseSource,
  SubmitComplaintInput,
} from "@/lib/complaints";

const STORAGE_KEY = "deskline.complaints.v1";

interface ComplaintsContextValue {
  complaints: ReadonlyArray<Complaint>;
  isStaffView: boolean;
  setStaffView: (enabled: boolean) => void;
  addComplaint: (
    input: SubmitComplaintInput,
    classificationReview?: ClassificationReview,
  ) => Complaint;
  getComplaintById: (id: string) => Complaint | undefined;
  saveClassificationSuggestion: (id: string, suggestion: AiCategorySuggestion) => void;
  reviewClassification: (id: string, finalCategory: ComplaintCategory) => void;
  saveApprovedResponse: (id: string, text: string, source: StaffResponseSource) => void;
  updateComplaintCategory: (id: string, category: ComplaintCategory) => void;
}

const ComplaintsContext = createContext<ComplaintsContextValue | null>(null);

function readStoredComplaints(): Array<Complaint> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    const validated = complaintListSchema.safeParse(parsed);
    if (!validated.success) {
      return null;
    }
    return validated.data;
  } catch {
    return null;
  }
}

function mergeWithSampleComplaints(stored: ReadonlyArray<Complaint>): Array<Complaint> {
  const storedIds = new Set(stored.map((item) => item.id));
  const missingSamples = SAMPLE_COMPLAINTS.filter((item) => !storedIds.has(item.id));
  return [...stored, ...missingSamples].toSorted((a, b) => b.id.localeCompare(a.id));
}

function saveComplaints(items: ReadonlyArray<Complaint>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors in prototype storage.
  }
}

export function ComplaintsProvider({ children }: { children: ReactNode }): ReactElement {
  const [complaints, setComplaints] = useState<Array<Complaint>>(SAMPLE_COMPLAINTS);
  const [isStaffView, setStaffView] = useState(false);

  useEffect(() => {
    const stored = readStoredComplaints();
    if (stored !== null) {
      setComplaints(mergeWithSampleComplaints(stored));
    }
  }, []);

  const addComplaint = useCallback(
    (input: SubmitComplaintInput, classificationReview?: ClassificationReview): Complaint => {
      const today = new Date().toISOString().slice(0, 10);
      const created: Complaint = {
        id: generateNextComplaintId(complaints),
        title: input.title.trim(),
        category: input.category,
        description: input.description.trim(),
        status: "Submitted",
        submittedAt: today,
        lastUpdatedAt: today,
        department: "ABC Logistics Employee Self-Service",
      };
      if (classificationReview !== undefined) {
        created.classificationReview = classificationReview;
      }
      setComplaints((prev) => {
        const next = [created, ...prev];
        saveComplaints(next);
        return next;
      });
      return created;
    },
    [complaints],
  );

  const getComplaintById = useCallback(
    (id: string): Complaint | undefined => {
      return complaints.find((item) => item.id === id);
    },
    [complaints],
  );

  const updateComplaint = useCallback(
    (id: string, update: (complaint: Complaint) => Complaint): void => {
      setComplaints((prev) => {
        const next = prev.map((complaint) => (complaint.id === id ? update(complaint) : complaint));
        saveComplaints(next);
        return next;
      });
    },
    [],
  );

  const saveClassificationSuggestion = useCallback(
    (id: string, suggestion: AiCategorySuggestion): void => {
      updateComplaint(id, (complaint) => ({
        ...complaint,
        classificationReview: createPendingClassification(suggestion),
      }));
    },
    [updateComplaint],
  );

  const reviewClassification = useCallback(
    (id: string, finalCategory: ComplaintCategory): void => {
      updateComplaint(id, (complaint) => {
        const existing = complaint.classificationReview;
        return {
          ...complaint,
          classificationReview:
            existing === undefined
              ? {
                  suggestedCategory: null,
                  confidence: null,
                  reviewStatus: "Approved",
                  finalCategory,
                  source: "Manual",
                }
              : {
                  ...existing,
                  reviewStatus: "Approved",
                  finalCategory,
                },
        };
      });
    },
    [updateComplaint],
  );

  const saveApprovedResponse = useCallback(
    (id: string, text: string, source: StaffResponseSource): void => {
      updateComplaint(id, (complaint) => ({
        ...complaint,
        staffResponse: createApprovedResponse(text, source, new Date().toISOString()),
      }));
    },
    [updateComplaint],
  );

  const updateComplaintCategory = useCallback(
    (id: string, category: ComplaintCategory): void => {
      const today = new Date().toISOString().slice(0, 10);
      updateComplaint(id, (complaint) => applyStaffCategoryChange(complaint, category, today));
    },
    [updateComplaint],
  );

  const value = useMemo<ComplaintsContextValue>(
    () => ({
      complaints,
      isStaffView,
      setStaffView,
      addComplaint,
      getComplaintById,
      saveClassificationSuggestion,
      reviewClassification,
      saveApprovedResponse,
      updateComplaintCategory,
    }),
    [
      complaints,
      isStaffView,
      addComplaint,
      getComplaintById,
      saveClassificationSuggestion,
      reviewClassification,
      saveApprovedResponse,
      updateComplaintCategory,
    ],
  );

  return <ComplaintsContext.Provider value={value}>{children}</ComplaintsContext.Provider>;
}

export function useComplaints(): ComplaintsContextValue {
  const context = useContext(ComplaintsContext);
  if (context === null) {
    throw new Error("useComplaints must be used inside ComplaintsProvider");
  }
  return context;
}
