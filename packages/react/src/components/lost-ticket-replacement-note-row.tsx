"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LostTicketReplacementNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ticket?: string;
  note?: string;
  reissued?: boolean;
}

/** Lost ticket replacement note row: how a lost ticket was matched to its order and whether a new one is issued. */
export const LostTicketReplacementNoteRow = React.forwardRef<HTMLDivElement, LostTicketReplacementNoteRowProps>(function LostTicketReplacementNoteRow(
  { className, ticket = "Tag 20418", note = "Matched by name and phone number at the counter", reissued = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{ticket}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", reissued ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{reissued ? "Reissued" : "Pending"}</span>
    </div>
  );
});
