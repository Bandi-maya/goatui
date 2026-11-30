"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DualControlCarRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  car?: string;
  note?: string;
  dual?: boolean;
}

/** Dual control car row: whether the lesson car has dual controls. */
export const DualControlCarRow = React.forwardRef<HTMLDivElement, DualControlCarRowProps>(function DualControlCarRow(
  { className, car = "Lesson car, white hatchback", note = "Registration on the booking", dual = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{car}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", dual ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{dual ? "Dual controls" : "Standard"}</span>
    </div>
  );
});
