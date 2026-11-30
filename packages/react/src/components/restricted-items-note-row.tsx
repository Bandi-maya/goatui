"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RestrictedItemsNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  status?: "accepted" | "limited" | "not-accepted";
}

/** Restricted items note row: an item type and the branch rule shown for it. Prop values only. */
export const RestrictedItemsNoteRow = React.forwardRef<HTMLDivElement, RestrictedItemsNoteRowProps>(function RestrictedItemsNoteRow(
  { className, item = "Batteries", note = "Rule shown by the branch for this item", status = "limited", ...props }, ref
) {
  const labels = { accepted: "Accepted", limited: "Limited", "not-accepted": "Not accepted" } as const;
  const tone = { accepted: "border-success/40 bg-success/10 text-success", limited: "border-warning/40 bg-warning/10 text-warning", "not-accepted": "border-destructive/40 bg-destructive/10 text-destructive" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[status])}>{labels[status]}</span>
    </div>
  );
});
