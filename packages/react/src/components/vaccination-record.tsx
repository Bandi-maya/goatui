"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Vaccination {
  id: string;
  vaccine: string;
  /** e.g. "Dose 2 of 2". */
  dose?: string;
  /** Preformatted, e.g. "12 Jan 2026". */
  date?: string;
  provider?: string;
  /** Preformatted next-due date; renders a reminder chip when present. */
  nextDue?: string;
}

export interface VaccinationRecordProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  vaccinations?: Vaccination[];
  emptyMessage?: React.ReactNode;
}

/** Vaccination record: vaccines with dose, date and next-due reminders. */
export const VaccinationRecord = React.forwardRef<HTMLDivElement, VaccinationRecordProps>(function VaccinationRecord(
  { className, title = "Vaccinations", vaccinations = [], emptyMessage = "No vaccinations on record", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {vaccinations.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {vaccinations.map((v) => (
            <li key={v.id} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground break-words">{v.vaccine}{v.dose && <span className="font-normal text-muted-foreground"> · {v.dose}</span>}</p>
                <p className="text-xs text-muted-foreground">
                  {v.date && <span className="tabular-nums">{v.date}</span>}
                  {v.date && v.provider && " · "}
                  {v.provider}
                </p>
              </div>
              {v.nextDue && (
                <span className="shrink-0 rounded-full bg-warning/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-warning">Next due {v.nextDue}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
