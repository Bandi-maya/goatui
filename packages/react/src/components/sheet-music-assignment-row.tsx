"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SheetMusicAssignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  piece?: string;
  parts?: string;
  issued?: boolean;
  onIssuedChange?: (issued: boolean) => void;
}

/** Sheet music assignment row: a piece assigned to voice parts, with an issued toggle. */
export const SheetMusicAssignmentRow = React.forwardRef<HTMLDivElement, SheetMusicAssignmentRowProps>(function SheetMusicAssignmentRow(
  { className, piece = "O Come, O Come Emmanuel, arr. Rutter", parts = "SATB, divisi in the last verse", issued = false, onIssuedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(issued);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{piece}</p>
        <p className="break-words text-xs text-muted-foreground">{parts}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onIssuedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Issued" : "Issue"}</button>
    </div>
  );
});
