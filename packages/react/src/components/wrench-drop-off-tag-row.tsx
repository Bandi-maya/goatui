"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WrenchDropOffTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tag?: string;
  note?: string;
  attached?: boolean;
}

/** Wrench drop off tag row: the tag number on the bike and whether it is attached. */
export const WrenchDropOffTagRow = React.forwardRef<HTMLDivElement, WrenchDropOffTagRowProps>(function WrenchDropOffTagRow(
  { className, tag = "Tag number 214", note = "Tied to the handlebar", attached = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{tag}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", attached ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{attached ? "Attached" : "Not attached"}</span>
    </div>
  );
});
