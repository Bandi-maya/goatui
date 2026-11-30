"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EntryGateStatusChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  gate: string;
  status: "open" | "busy" | "closed";
  /** Estimated wait in minutes, shown when busy. */
  waitMinutes?: number;
}

const TONE = { open: "border-success", busy: "border-warning", closed: "border-destructive" } as const;

/** Entry gate state as a chip. Status is always a word: Open, Busy with the wait, or Closed. */
const EntryGateStatusChip = React.forwardRef<HTMLSpanElement, EntryGateStatusChipProps>(({ gate, status, waitMinutes, className, ...props }, ref) => {
  const word = status === "open" ? "Open" : status === "closed" ? "Closed" : waitMinutes ? `Busy · about ${Math.round(waitMinutes)} min wait` : "Busy";
  return (
    <span ref={ref} role="status" className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border-2 bg-card px-4 text-sm text-card-foreground", TONE[status], className)} {...props}>
      <strong>{gate}</strong><span>{word}</span>
    </span>
  );
});
EntryGateStatusChip.displayName = "EntryGateStatusChip";

export { EntryGateStatusChip };
