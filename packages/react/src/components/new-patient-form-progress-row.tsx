"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface NewPatientFormProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  section?: string;
  note?: string;
  complete?: boolean;
}

/** New patient form progress row: registration sections completed out of the total. */
export const NewPatientFormProgressRow = React.forwardRef<HTMLDivElement, NewPatientFormProgressRowProps>(function NewPatientFormProgressRow(
  { className, section = "Medical history section", note = "Registration form sent to the patient", complete = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{section}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", complete ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{complete ? "Done" : "In progress"}</span>
    </div>
  );
});
