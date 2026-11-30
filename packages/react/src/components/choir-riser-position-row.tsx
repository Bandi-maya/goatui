"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChoirRiserPositionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  member?: string;
  row?: string;
  position?: number;
  voicePart?: string;
}

/** Choir riser position row: who stands where on the risers, with their voice part. */
export const ChoirRiserPositionRow = React.forwardRef<HTMLDivElement, ChoirRiserPositionRowProps>(function ChoirRiserPositionRow(
  { className, member = "Grace Thomas", row = "Second row", position = 4, voicePart = "Alto", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-10 shrink-0 rounded-md border border-border bg-muted py-1 text-center text-sm font-bold tabular-nums text-foreground">{position}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{member}</p>
        <p className="break-words text-xs text-muted-foreground">{row} · {voicePart}</p>
      </div>
    </div>
  );
});
