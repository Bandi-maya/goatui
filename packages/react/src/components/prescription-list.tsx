"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface Prescription {
  id: string;
  medication: string;
  /** e.g. "500 mg". */
  dosage?: string;
  /** e.g. "Twice daily, with food". */
  frequency?: string;
  prescribedBy?: string;
  /** Preformatted, e.g. "until 12 Dec". */
  validUntil?: string;
  refillsLeft?: number;
  status?: "active" | "expired" | "pending";
}

export interface PrescriptionListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  prescriptions?: Prescription[];
  onRefill?: (id: string) => void;
  refillLabel?: string;
  emptyMessage?: React.ReactNode;
}

const STATUS: Record<string, string> = {
  active: "bg-success/10 text-success",
  expired: "bg-muted text-muted-foreground",
  pending: "bg-warning/10 text-warning",
};

/** Prescription list: medication rows with dosage, refills left and a refill action. */
export const PrescriptionList = React.forwardRef<HTMLDivElement, PrescriptionListProps>(function PrescriptionList(
  { className, title = "Prescriptions", prescriptions = [], onRefill, refillLabel = "Request refill", emptyMessage = "No prescriptions", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {prescriptions.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {prescriptions.map((rx) => (
            <li key={rx.id} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground break-words">
                  {rx.medication}
                  {rx.dosage && <span className="font-normal tabular-nums text-muted-foreground"> {rx.dosage}</span>}
                </p>
                <p className="text-xs text-muted-foreground">
                  {rx.frequency}
                  {rx.prescribedBy && ` · ${rx.prescribedBy}`}
                  {rx.validUntil && <> · <span className="tabular-nums">{rx.validUntil}</span></>}
                </p>
              </div>
              {rx.refillsLeft != null && (
                <span className={cn("shrink-0 text-xs tabular-nums", rx.refillsLeft === 0 ? "font-semibold text-destructive" : "text-muted-foreground")}>
                  {rx.refillsLeft} {rx.refillsLeft === 1 ? "refill" : "refills"} left
                </span>
              )}
              {rx.status && (
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold capitalize", STATUS[rx.status])}>{rx.status}</span>
              )}
              {onRefill && rx.status !== "expired" && (
                <button
                  type="button"
                  onClick={() => onRefill(rx.id)}
                  className={cn("min-h-9 shrink-0 rounded-lg border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
                >
                  {refillLabel}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
