"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ShowNotesSectionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  section?: string;
  itemCount?: number;
  written?: boolean;
  onEdit?: () => void;
}

/** Show notes section row: one section of the notes (links, timestamps) with draft state. */
export const ShowNotesSectionRow = React.forwardRef<HTMLDivElement, ShowNotesSectionRowProps>(function ShowNotesSectionRow(
  { className, section = "Links and resources", itemCount = 6, written = false, onEdit, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{section}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{itemCount} items</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", written ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>{written ? "Written" : "Draft"}</span>
      <button type="button" onClick={onEdit} className={cn("shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground", FOCUS_RING)}>Edit</button>
    </div>
  );
});
