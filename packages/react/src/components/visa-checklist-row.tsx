"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface VisaChecklistRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** Document name, e.g. "Passport". */
  document: string;
  /** e.g. "Valid till Mar 2031". */
  note?: string;
  status: "ready" | "pending" | "expired";
}

const STATUS: Record<VisaChecklistRowProps["status"], { label: string; cls: string; icon: boolean }> = {
  ready: { label: "Ready", cls: "bg-success/10 text-success", icon: true },
  pending: { label: "Pending", cls: "bg-warning/10 text-warning", icon: false },
  expired: { label: "Expired", cls: "bg-destructive/10 text-destructive", icon: false },
};

/** Visa and document checklist row: document, note and a status pill. */
const VisaChecklistRow = React.forwardRef<HTMLElement, VisaChecklistRowProps>(
  ({ className, "aria-label": ariaLabel, document: docName, note, status, ...props }, ref) => {
    const s = STATUS[status];
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
          <span
            aria-hidden
            className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full", s.cls)}
          >
            {s.icon ? (
              <IconCheck size={16} />
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{docName}</p>
            {note && <p className="truncate text-xs text-muted-foreground">{note}</p>}
          </div>
          <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium", s.cls)}>{s.label}</span>
        </div>
      </section>
    );
  }
);
VisaChecklistRow.displayName = "VisaChecklistRow";

export { VisaChecklistRow };
