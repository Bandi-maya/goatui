"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface PatchTestStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  client?: string;
  treatment?: string;
  testedOn?: string;
  expired?: boolean;
  onRebook?: () => void;
}

/** Patch test status row: allergy patch test validity before a color service. */
export const PatchTestStatusRow = React.forwardRef<HTMLDivElement, PatchTestStatusRowProps>(function PatchTestStatusRow(
  { className, client = "Neha Joshi", treatment = "Permanent color", testedOn = "tested 12 Nov, valid to 12 Feb", expired = false, onRebook, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{client} <span className="font-normal text-muted-foreground">· {treatment}</span></p>
        <p className="break-words text-xs text-muted-foreground">{testedOn}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", expired ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>{expired ? "Expired" : "Valid"}</span>
      {expired && (
        <button type="button" onClick={onRebook} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>Rebook test</button>
      )}
    </div>
  );
});
