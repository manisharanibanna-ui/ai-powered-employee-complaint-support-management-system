import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactElement, ReactNode } from "react";

import {
  SAMPLE_COMPLAINTS,
  complaintListSchema,
  generateNextComplaintId,
} from "@/lib/complaints";
import type { Complaint, SubmitComplaintInput } from "@/lib/complaints";

const STORAGE_KEY = "deskline.complaints.v1";

interface ComplaintsContextValue {
  complaints: ReadonlyArray<Complaint>;
  addComplaint: (input: SubmitComplaintInput) => Complaint;
  getComplaintById: (id: string) => Complaint | undefined;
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

function saveComplaints(items: ReadonlyArray<Complaint>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors in prototype storage.
  }
}

export function ComplaintsProvider({ children }: { children: ReactNode }): ReactElement {
  const [complaints, setComplaints] = useState<Array<Complaint>>(SAMPLE_COMPLAINTS);

  useEffect(() => {
    const stored = readStoredComplaints();
    if (stored !== null) {
      setComplaints(stored);
    }
  }, []);

  const addComplaint = useCallback(
    (input: SubmitComplaintInput): Complaint => {
      const today = new Date().toISOString().slice(0, 10);
      const created: Complaint = {
        id: generateNextComplaintId(complaints),
        title: input.title.trim(),
        category: input.category,
        description: input.description.trim(),
        status: "Submitted",
        submittedAt: today,
        lastUpdatedAt: today,
        department: "Employee Self-Service",
      };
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

  const value = useMemo<ComplaintsContextValue>(
    () => ({
      complaints,
      addComplaint,
      getComplaintById,
    }),
    [complaints, addComplaint, getComplaintById],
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