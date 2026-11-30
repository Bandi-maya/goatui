"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DiveCall = "running" | "limited" | "cancelled";

export interface DiveConditionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Visibility in metres, reported by the operator. */
  visibility: number;
  /** Visibility that fills the bar, in metres. Defaults to 30. */
  scale?: number;
  /** Surface and current text from the operator, for example Calm surface, light current. */
  report?: string;
  /** The operator's call. */
  call: DiveCall;
  /** Reason text from the operator. */
  reason?: string;
}

const CW: Record<DiveCall, string> = { running: "Trip running", limited: "Trip running, some sites changed", cancelled: "Trip cancelled" };
const CB: Record<DiveCall, string> = { running: "border-success", limited: "border-warning", cancelled: "border-destructive" };

/** A conditions and visibility call row. The reported visibility with a bar, the operator's report text and the call in words (Trip running, Trip running, some sites changed, Trip cancelled) with a success, warning or destructive frame. All values are the operator's, nothing is forecast or advised. */
const DiveConditionsRow = React.forwardRef<HTMLDivElement, DiveConditionsRowProps>(({ visibility, scale = 30, report, call, reason, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", CB[call], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Visibility {visibility} m</p><p role="status" className="text-xs font-semibold text-foreground">{CW[call]}</p></div>
    <div role="img" aria-label={`Visibility ${visibility} metres of ${scale}`} className="mt-1 h-2 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${Math.min(100, (visibility / scale) * 100)}%` }} /></div>
    {report && <p className="mt-1 break-words text-xs text-muted-foreground">{report}</p>}
    {reason && <p className="break-words text-xs text-foreground">{reason}</p>}
  </div>
));
DiveConditionsRow.displayName = "DiveConditionsRow";

export { DiveConditionsRow };
