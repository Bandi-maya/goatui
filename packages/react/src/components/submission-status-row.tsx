"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SubmissionStatus = "not-submitted" | "submitted" | "in-review" | "graded" | "resubmit";

export interface SubmissionStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Assignment name. */
  assignment: string;
  status: SubmissionStatus;
  /** Due text, for example Fri 15 Mar. */
  due: string;
  /** Grade text, shown when graded. */
  grade?: string;
}

const W: Record<SubmissionStatus, string> = { "not-submitted": "Not submitted", submitted: "Submitted", "in-review": "In review", graded: "Graded", resubmit: "Resubmit" };
const P: Record<SubmissionStatus, string> = { "not-submitted": "M4 10h12", submitted: "M3 10l14-6-5 12-2-5z", "in-review": "M10 3a7 7 0 100 14 7 7 0 000-14zM10 6v4l3 2", graded: "M4 10.5l4 4 8-9", resubmit: "M4 10a6 6 0 0110-4.5M16 3v4h-4M16 10a6 6 0 01-10 4.5M4 17v-4h4" };

/** An assignment submission status row. The name and due date, and a status chip with its own icon and word (Not submitted, Submitted, In review, Graded, Resubmit). Graded shows the grade. Resubmit has a dashed border. */
const SubmissionStatusRow = React.forwardRef<HTMLDivElement, SubmissionStatusRowProps>(({ assignment, status, due, grade, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-foreground">{assignment}</p>
      <p className="text-xs text-muted-foreground">Due {due}</p>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      {status === "graded" && grade && <span className="text-sm font-semibold tabular-nums text-foreground">{grade}</span>}
      <span role="status" className={cn("inline-flex h-7 items-center gap-1 rounded-md border-2 px-2 text-xs font-semibold", status === "graded" ? "border-foreground bg-foreground text-background" : status === "resubmit" ? "border-dashed border-foreground text-foreground" : status === "not-submitted" ? "border-foreground text-foreground" : "border-border bg-muted text-foreground")}>
        <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={P[status]} /></svg>{W[status]}
      </span>
    </div>
  </div>
));
SubmissionStatusRow.displayName = "SubmissionStatusRow";

export { SubmissionStatusRow };
