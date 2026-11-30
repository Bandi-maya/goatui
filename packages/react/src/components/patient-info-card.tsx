"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface PatientInfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  /** Preformatted, e.g. "34 yrs · F". */
  demographics?: string;
  bloodType?: string;
  allergies?: string[];
  conditions?: string[];
  /** Preformatted, e.g. "Dr Rao · +91 ...". */
  emergencyContact?: string;
}

/** Patient info card: identity, blood type, allergies and conditions at a glance. */
export const PatientInfoCard = React.forwardRef<HTMLDivElement, PatientInfoCardProps>(function PatientInfoCard(
  { className, name, demographics, bloodType, allergies = [], conditions = [], emergencyContact, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-3">
        <InitialsAvatar name={name ?? "?"} size={44} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{name}</p>
          {demographics && <p className="text-xs text-muted-foreground">{demographics}</p>}
        </div>
        {bloodType && (
          <div className="shrink-0 text-center">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Blood</p>
            <p className="text-sm font-bold text-foreground">{bloodType}</p>
          </div>
        )}
      </div>
      {allergies.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-destructive">Allergies</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {allergies.map((a) => <span key={a} className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">{a}</span>)}
          </div>
        </div>
      )}
      {conditions.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-muted-foreground">Conditions</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {conditions.map((c) => <span key={c} className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-foreground">{c}</span>)}
          </div>
        </div>
      )}
      {emergencyContact && <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">Emergency contact: <span className="font-medium text-foreground">{emergencyContact}</span></p>}
    </div>
  );
});
