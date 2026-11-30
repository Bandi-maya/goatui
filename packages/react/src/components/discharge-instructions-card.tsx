"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DischargeInstructionsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  petName?: string;
  procedure?: string;
  medications?: string[];
  activity?: string;
  followUp?: string;
  warningSigns?: string;
}

/** Discharge instructions card: home care after a procedure. */
export const DischargeInstructionsCard = React.forwardRef<HTMLDivElement, DischargeInstructionsCardProps>(function DischargeInstructionsCard(
  {
    className,
    petName = "Miso",
    procedure = "Dental scaling",
    medications = ["Meloxicam 0.1 ml once daily, 3 days, with food"],
    activity = "Quiet rest tonight; normal routine from tomorrow.",
    followUp = "Recheck in 10 days if any drooling returns.",
    warningSigns = "Call us if she refuses food for more than a day or the gums look pale.",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">Home care for {petName}</p>
      <p className="break-words text-xs text-muted-foreground">{procedure} · discharged today</p>
      <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
        <div>
          <p className="font-medium text-foreground">Medication</p>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-muted-foreground">
            {medications.map((m) => (
              <li key={m} className="break-words">{m}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium text-foreground">Activity</p>
          <p className="mt-0.5 break-words text-muted-foreground">{activity}</p>
        </div>
        <div>
          <p className="font-medium text-foreground">Follow-up</p>
          <p className="mt-0.5 break-words text-muted-foreground">{followUp}</p>
        </div>
        <p className="break-words rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1.5 text-warning">
          {warningSigns}
        </p>
      </div>
    </div>
  );
});
