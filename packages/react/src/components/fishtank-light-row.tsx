"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankLightRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours the light has been on. */
  hoursOn: number;
  /** Hours the desk plans for the light. */
  plannedHours: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A tank light row. One cell per planned hour filled for each hour on, with a dashed cell for each hour past the plan, and a line in words (Light on 8 h of 10 h, 2 h left, or Light on 11 h, 1 h over the 10 h plan). The frame turns to the warning token past the plan. Hours are props from the desk, nothing is advised. */
const FishtankLightRow = React.forwardRef<HTMLDivElement, FishtankLightRowProps>(({ hoursOn, plannedHours, className, ...props }, ref) => {
  const over = hoursOn > plannedHours;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(hoursOn, plannedHours) }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < hoursOn ? "bg-foreground" : "bg-card", i >= plannedHours && "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Light on ${hoursOn} h, ${hoursOn - plannedHours} h over the ${plannedHours} h plan` : `Light on ${hoursOn} h of ${plannedHours} h, ${plannedHours - hoursOn} h left`}</p>
    </div>
  );
});
FishtankLightRow.displayName = "FishtankLightRow";

export { FishtankLightRow };
