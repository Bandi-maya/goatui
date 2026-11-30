"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface DeliveryInstructionNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  note?: string;
  meta?: string;
  onEdit?: () => void;
}

/** Delivery instruction note row: the note left for the driver, who left it and when, with an edit action. */
export const DeliveryInstructionNoteRow = React.forwardRef<HTMLDivElement, DeliveryInstructionNoteRowProps>(function DeliveryInstructionNoteRow(
  { className, note = "Leave with the security desk if I am not home. Call the guard on arrival.", meta = "Added by you, 2 min ago", onEdit, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm text-foreground">{note}</p>
        <p className="break-words text-xs text-muted-foreground">{meta}</p>
      </div>
      <button type="button" onClick={onEdit} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-border bg-background text-foreground", FOCUS_RING)}>Edit</button>
    </div>
  );
});
