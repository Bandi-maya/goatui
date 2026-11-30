"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopHireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hats out on hire. */
  out: number;
  /** Hats back from hire. */
  back: number;
}


/** A hat hire row. A cell for the hats out with a right chevron and a cell for the hats back with a left chevron, each with its count, and a line in words (Hire 6 out, 2 back). Counts are props from the desk, nothing is advised. */
const HatshopHireRow = React.forwardRef<HTMLDivElement, HatshopHireRowProps>(({ out, back, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex gap-1.5"><span className="flex flex-1 items-center justify-between rounded-md border-2 border-foreground bg-foreground px-2 py-1.5 text-card"><span className="text-lg font-bold tabular-nums">{out}</span><span className="inline-flex items-center gap-1 text-xs font-semibold">out <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg></span></span><span className="flex flex-1 items-center justify-between rounded-md border-2 border-foreground px-2 py-1.5 text-foreground"><span className="inline-flex items-center gap-1 text-xs font-semibold"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M13 4l-6 6 6 6" /></svg> back</span><span className="text-lg font-bold tabular-nums">{back}</span></span></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Hire ${out} out, ${back} back`}</p>
  </div>
));
HatshopHireRow.displayName = "HatshopHireRow";

export { HatshopHireRow };
