"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ReceptionDeskNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  note?: string;
  author?: string;
  read?: boolean;
}

/** Reception desk note row: a note left at the front desk and whether it was read. */
export const ReceptionDeskNoteRow = React.forwardRef<HTMLDivElement, ReceptionDeskNoteRowProps>(function ReceptionDeskNoteRow(
  { className, note = "Patient prefers text messages", author = "Added by Priya at reception", read = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{note}</p>
        <p className="break-words text-xs text-muted-foreground">{author}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", read ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{read ? "Read" : "Unread"}</span>
    </div>
  );
});
