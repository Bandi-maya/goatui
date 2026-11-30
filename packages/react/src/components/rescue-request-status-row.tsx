"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export type RescueStep = "received" | "dispatched" | "on-scene" | "resolved";

export interface RescueRequestStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  need?: string;
  location?: string;
  step?: RescueStep;
}

const STEPS: RescueStep[] = ["received", "dispatched", "on-scene", "resolved"];
const LABEL: Record<RescueStep, string> = { received: "Received", dispatched: "Crew dispatched", "on-scene": "Crew on scene", resolved: "Resolved" };

/** Rescue request status row: a help request and how far the response has got, in four steps. */
export const RescueRequestStatusRow = React.forwardRef<HTMLDivElement, RescueRequestStatusRowProps>(function RescueRequestStatusRow(
  { className, need = "Elderly neighbour needs a lift out, cannot drive", location = "14 Cedar Lane", step = "dispatched", ...props }, ref
) {
  const idx = STEPS.indexOf(step);
  const done = step === "resolved";
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{need}</p>
        <p className={cn("shrink-0 text-xs font-medium", done ? "text-success" : "text-primary")}>{LABEL[step]}</p>
      </div>
      <div role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={idx + 1} aria-label={`${LABEL[step]}, step ${idx + 1} of 4`} className="mt-1.5 flex gap-1">
        {STEPS.map((s, i) => (
          <span key={s} className={cn("h-1.5 flex-1 rounded-full", i <= idx ? (done ? "bg-success" : "bg-primary") : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">{location}</p>
    </div>
  );
});
