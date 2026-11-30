"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Approve the sketch before anything bakes. */
export interface CakeSketchSignOffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  startDay?: string;
  note?: string;
}

export const CakeSketchSignOffRow = React.forwardRef<HTMLDivElement, CakeSketchSignOffRowProps>(
  function CakeSketchSignOffRow(
    {
      className,
      startDay = "Tuesday",
      note = "every custom cake starts as a pencil sketch, and nothing bakes until you approve it",
      ...props
    },
    ref
  ) {
    const [approved, setApproved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The sketch</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            before baking
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={approved}
          onClick={() => setApproved((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            approved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {approved ? "Sketch approved" : "Approve the sketch"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {approved
            ? "Approved. Baking starts " + startDay + "; the sketch goes in the order book."
            : "Take your time: changes are free until the tick."}
        </p>
      </div>
    );
  }
);

export default CakeSketchSignOffRow;
