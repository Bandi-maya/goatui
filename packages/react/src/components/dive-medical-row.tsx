"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DiveFormStatus = "not-started" | "in-progress" | "submitted" | "needs-review";

export interface DiveMedicalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Form status, set by the operator. */
  status: DiveFormStatus;
  /** Sections completed. */
  done?: number;
  /** Sections in the form. */
  total?: number;
  /** Note from the operator, for example Reviewed within 2 working days. */
  note?: string;
  /** Called when Open form is pressed. */
  onOpen?: () => void;
}

const SW: Record<DiveFormStatus, string> = { "not-started": "Not started", "in-progress": "In progress", submitted: "Submitted", "needs-review": "Needs review by the operator" };
const SB: Record<DiveFormStatus, string> = { "not-started": "border-border", "in-progress": "border-dashed border-border", submitted: "border-success", "needs-review": "border-warning" };

/** A medical form status row. The status in words (Not started, In progress, Submitted, Needs review by the operator), a section count with a bar and an Open form button until it is submitted. It only shows a status, the answers and any decision stay with the operator. */
const DiveMedicalRow = React.forwardRef<HTMLDivElement, DiveMedicalRowProps>(({ status, done, total, note, onOpen, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3", SB[status], className)} {...props}>
    <div className="min-w-[10rem] flex-1">
      <p className="text-sm font-semibold text-foreground">Medical form</p>
      <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{status === "submitted" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{SW[status]}</p>
      {done !== undefined && total !== undefined && <><p className="text-xs text-muted-foreground">{done} of {total} sections</p><div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground" style={{ width: `${total > 0 ? Math.min(100, (done / total) * 100) : 0}%` }} /></div></>}
      {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    {status !== "submitted" && <button type="button" onClick={onOpen} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{status === "not-started" ? "Open form" : "Continue form"}</button>}
  </div>
));
DiveMedicalRow.displayName = "DiveMedicalRow";

export { DiveMedicalRow };
