"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Hand-finished buttonholes and topstitching. */
export interface StitchHandFinishRowProps extends React.HTMLAttributes<HTMLDivElement> {
  extraDays?: number;
}

export const StitchHandFinishRow = React.forwardRef<HTMLDivElement, StitchHandFinishRowProps>(
  function StitchHandFinishRow({ className, extraDays = 2, ...props }, ref) {
    const [added, setAdded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Hand finishing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the slow way
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Buttonholes and topstitching by hand, the way the old bench taught.
        </p>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? "Hand finishing added" : "Add hand finishing"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "On the bench card; " + extraDays + " extra days and worth every one."
            : "Machine-finished is the standard; hand is there if you want it."}
        </p>
      </div>
    );
  }
);

export default StitchHandFinishRow;
