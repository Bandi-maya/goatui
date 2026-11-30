"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VetVisitCardProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  vet?: string;
  clinic?: string;
  date?: string;
  reason?: string;
  followUp?: string;
}

/** Vet visit card: visit summary with follow-up. */
export const VetVisitCard = React.forwardRef<HTMLDivElement, VetVisitCardProps>(function VetVisitCard(
  { className, petName = "Bruno", vet = "Dr. Ananya Rao", clinic = "Cessna Lifeline", date = "Nov 18", reason = "Annual checkup + dental scale", followUp = "Recheck teeth in 6 months", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{petName} · {reason}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>
      </div>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">{vet} · {clinic}</p>
      {followUp && (
        <p className="mt-2 break-words rounded-lg bg-muted px-2.5 py-1.5 text-xs text-foreground">
          <span className="font-medium">Follow-up:</span> {followUp}
        </p>
      )}
    </div>
  );
});
