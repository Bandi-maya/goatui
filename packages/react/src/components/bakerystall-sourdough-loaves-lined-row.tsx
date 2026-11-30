"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BakerystallSourdoughLoavesLinedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  lined?: boolean;
}

/** Bakerystall sourdough loaves lined row: the sourdough loaves and whether it is lined up. */
export const BakerystallSourdoughLoavesLinedRow = React.forwardRef<HTMLDivElement, BakerystallSourdoughLoavesLinedRowProps>(function BakerystallSourdoughLoavesLinedRow(
  { className, item = "Sourdough loaves, tall batch", note = "Lined up at the back", lined = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", lined ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{lined ? "Lined up" : "Not lined up"}</span>
    </div>
  );
});
