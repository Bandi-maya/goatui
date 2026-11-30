"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConditionReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Area inspected, for example Frame. */
  area: string;
  grade: "excellent" | "good" | "fair" | "poor";
  /** Condition note. */
  note?: string;
  /** Show the note expanded at first. */
  defaultOpen?: boolean;
}

const GRADES = ["poor", "fair", "good", "excellent"] as const;
const LABEL = { excellent: "Excellent", good: "Good", fair: "Fair", poor: "Poor" };

/** One line of a lot condition report. The area, a four cell grade meter filled up to the grade, the grade written out, and an expandable note. The note button says Show note or Hide note, and the meter is never the only carrier of the grade. */
const ConditionReportRow = React.forwardRef<HTMLDivElement, ConditionReportRowProps>(({ area, grade, note, defaultOpen = false, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(defaultOpen), id = React.useId(), n = GRADES.indexOf(grade) + 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md border-b border-border py-2", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="w-20 shrink-0 break-words text-sm font-semibold text-foreground">{area}</p>
        <span role="img" aria-label={`Grade ${LABEL[grade]}, ${n} of 4`} className="flex w-20 shrink-0 gap-0.5">{GRADES.map((g, k) => <span key={g} className={cn("h-3 flex-1 rounded-sm border border-foreground", k < n && "bg-foreground")} />)}</span>
        <p className="min-w-0 flex-1 text-sm text-foreground">{LABEL[grade]}</p>
        {note && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="min-h-10 shrink-0 rounded-md px-1 text-xs font-semibold text-foreground underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">{open ? "Hide note" : "Show note"}</button>}
      </div>
      {note && open && <p id={id} className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
ConditionReportRow.displayName = "ConditionReportRow";

export { ConditionReportRow };
