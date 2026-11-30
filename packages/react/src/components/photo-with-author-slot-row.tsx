"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PhotoWithAuthorSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  time?: string;
  group?: string;
  length?: string;
  full?: boolean;
  onChoose?: () => void;
}

/** Photo with author slot row: a time to be photographed with the author, group size and how long it takes. Open slots can be chosen. */
export const PhotoWithAuthorSlotRow = React.forwardRef<HTMLDivElement, PhotoWithAuthorSlotRowProps>(function PhotoWithAuthorSlotRow(
  { className, time = "7:45 PM", group = "Up to four people", length = "Two minutes at the signing table", full = false, onChoose, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{time}</p>
        <p className="break-words text-xs text-muted-foreground">{group}</p>
        <p className="break-words text-xs text-muted-foreground">{length}</p>
      </div>
      {full ? (
        <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-border bg-muted text-muted-foreground")}>Full</span>
      ) : (
        <button type="button" onClick={onChoose} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Choose</button>
      )}
    </div>
  );
});
