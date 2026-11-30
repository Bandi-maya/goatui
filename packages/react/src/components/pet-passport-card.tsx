"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface PassportEntry {
  id: string;
  label: string;
  detail: string;
  valid: boolean;
}

const DEFAULT_ENTRIES: PassportEntry[] = [
  { id: "rabies", label: "Rabies vaccine", detail: "Valid till Feb 2027", valid: true },
  { id: "dhpp", label: "DHPP booster", detail: "Valid till Aug 2026", valid: true },
  { id: "fit-to-fly", label: "Fit-to-fly certificate", detail: "Expired Sep 2025", valid: false },
];

/** Travel-ready pet passport with vaccine/document validity. */
export interface PetPassportCardProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  breed?: string;
  entries?: PassportEntry[];
}

export const PetPassportCard = React.forwardRef<HTMLDivElement, PetPassportCardProps>(
  function PetPassportCard(
    { className, petName = "Bruno", breed = "Golden retriever", entries = DEFAULT_ENTRIES, ...props },
    ref
  ) {
    const allValid = entries.every((e) => e.valid);
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="font-serif text-lg text-foreground">{petName}'s passport</h4>
            <p className="mt-0.5 text-xs text-muted-foreground">{breed}</p>
          </div>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              allValid ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {allValid ? "Travel ready" : "Renewal needed"}
          </span>
        </div>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2">
          {entries.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <CheckIcon
                  className={cn("h-3.5 w-3.5", e.valid ? "text-success" : "text-warning")}
                  aria-hidden="true"
                />
                {e.label}
              </span>
              <span className={cn("text-xs", e.valid ? "text-muted-foreground" : "text-warning")}>
                {e.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default PetPassportCard;
