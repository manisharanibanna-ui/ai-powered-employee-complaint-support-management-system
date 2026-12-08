import { Link } from "@tanstack/react-router";
import { ClipboardList, LayoutDashboard, Plus, ShieldCheck, UserCheck } from "lucide-react";
import type { ReactElement } from "react";

import { useComplaints } from "@/components/complaints-provider";

export function PortalHeader(): ReactElement {
  const { isStaffView, setStaffView } = useComplaints();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">ABC Logistics</span>
            <span className="text-xs text-muted-foreground">Complaint Handling System</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{
              className:
                "inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground",
            }}
            inactiveProps={{
              className:
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            }}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/complaints"
            activeProps={{
              className:
                "inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground",
            }}
            inactiveProps={{
              className:
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            }}
          >
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            <span>Complaints</span>
          </Link>

          <Link
            to="/submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Submit Complaint</span>
            <span className="sm:hidden">Submit</span>
          </Link>
        </nav>

        <button
          type="button"
          aria-pressed={isStaffView}
          onClick={() => {
            setStaffView(!isStaffView);
          }}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            isStaffView
              ? "border-primary bg-accent text-accent-foreground"
              : "border-input bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
          title="Demonstration staff controls; no real staff authentication"
        >
          <UserCheck className="h-4 w-4" aria-hidden="true" />
          {isStaffView ? "Exit staff demo" : "Staff demo"}
        </button>
      </div>
    </header>
  );
}
