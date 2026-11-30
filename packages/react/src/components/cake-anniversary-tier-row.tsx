"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Freeze the top tier; we re-ice it for the first anniversary. */
export interface CakeAnniversaryTierRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const CakeAnniversaryTierRow = React.forwardRef<HTMLDivElement, CakeAnniversaryTierRowProps>(
  function CakeAnniversaryTierRow(
    {
      className,
      note = "the top tier freezes beautifully; bring it back next year and we re-ice it for the anniversary",
      ...props
    },
    ref
  ) {
    const [kept, setKept] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The anniversary tier</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            a year on
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={kept}
          onClick={() => setKept((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            kept ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {kept ? "Top tier kept" : "Keep the top tier"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {kept
            ? "Boxed for the freezer; the re-icing goes in our diary for next year."
            : "A year from now it cuts again: fresh icing, same sponge."}
        </p>
      </div>
    );
  }
);

export default CakeAnniversaryTierRow;
