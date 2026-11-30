"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface DueCardsTileProps extends React.HTMLAttributes<HTMLDivElement> {
  due?: number;
  newCards?: number;
  deck?: string;
  onStart?: () => void;
}

/** Due cards count tile: reviews due and new cards with start action. */
export const DueCardsTile = React.forwardRef<HTMLDivElement, DueCardsTileProps>(function DueCardsTile(
  { className, due = 48, newCards = 12, deck = "Spanish B1", onStart, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{deck}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tabular-nums text-foreground">{due}</span>
        <span className="text-sm text-muted-foreground">due</span>
        <span className="text-sm tabular-nums text-primary">+{newCards} new</span>
      </div>
      <button type="button" onClick={onStart} disabled={due === 0 && newCards === 0} className={cn("mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50", FOCUS_RING)}>
        {due + newCards > 0 ? "Start review" : "All caught up"}
      </button>
    </div>
  );
});
