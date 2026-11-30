"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Fabric swatches posted before you commit. */
export interface StitchSwatchMailRowProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  arrivalDay?: string;
}

export const StitchSwatchMailRow = React.forwardRef<HTMLDivElement, StitchSwatchMailRowProps>(
  function StitchSwatchMailRow(
    { className, count = 3, arrivalDay = "Thursday", ...props },
    ref
  ) {
    const [posted, setPosted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Swatches by post</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            free
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Feel the cloth at home first; {count} swatches in an envelope, no charge.
        </p>
        <button
          type="button"
          aria-pressed={posted}
          onClick={() => setPosted((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            posted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {posted ? "Swatches posted" : "Post the swatches"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {posted
            ? "In today's post; they land with the second post " + arrivalDay + "."
            : "Cut from the rolls you shortlisted, labelled by name."}
        </p>
      </div>
    );
  }
);

export default StitchSwatchMailRow;
