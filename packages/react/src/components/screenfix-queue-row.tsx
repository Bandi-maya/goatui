"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jobs ahead at the bench. */
  ahead: number;
  /** Minutes the kiosk lists for one job. */
  minutesPerJob: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const dur = (m: number) => `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim() || "0 min";

/** A bench queue row. One cell for each job ahead and a marker for the phone, and the wait in words (3 jobs ahead, about 45 min, or Next in line). Counts and minutes are props from the kiosk, nothing is promised. */
const ScreenfixQueueRow = React.forwardRef<HTMLDivElement, ScreenfixQueueRowProps>(({ ahead, minutesPerJob, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex flex-wrap items-center gap-1">{Array.from({ length: Math.min(20, Math.max(0, ahead)) }, (_, i) => <span key={i} className="block h-5 w-4 rounded-md border-2 border-foreground bg-foreground" />)}<span className="block h-5 w-4 rounded-md border-2 border-dashed border-foreground bg-card" /></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ahead <= 0 ? "Next in line" : `${plural(ahead, "job")} ahead, about ${dur(ahead * minutesPerJob)}`}</p>
  </div>
));
ScreenfixQueueRow.displayName = "ScreenfixQueueRow";

export { ScreenfixQueueRow };
