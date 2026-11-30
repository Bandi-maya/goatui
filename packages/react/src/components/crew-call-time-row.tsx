"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrewCallTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  role?: string;
  name?: string;
  callTime?: string;
  confirmed?: boolean;
}

/** Crew call time row: crew role, person, call time and whether they confirmed. */
export const CrewCallTimeRow = React.forwardRef<HTMLDivElement, CrewCallTimeRowProps>(function CrewCallTimeRow(
  { className, role = "Makeup artist", name = "Divya Nair", callTime = "6:30 AM", confirmed = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 text-sm font-semibold tabular-nums text-foreground">{callTime}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{role}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium", confirmed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{confirmed ? "Confirmed" : "Awaiting"}</span>
    </div>
  );
});
