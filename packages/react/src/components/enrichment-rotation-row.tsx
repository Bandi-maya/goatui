"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Toys rotate weekly so the kennel stays interesting. */
export interface EnrichmentRotationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRotate"> {
  kennelLabel?: string;
  itemLabel?: string;
  onRotate?: () => void;
}

export const EnrichmentRotationRow = React.forwardRef<HTMLDivElement, EnrichmentRotationRowProps>(
  function EnrichmentRotationRow(
    {
      className,
      kennelLabel = "Kennel 7",
      itemLabel = "puzzle feeder this week",
      onRotate,
      ...props
    },
    ref
  ) {
    const [rotated, setRotated] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{kennelLabel}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              rotated ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {rotated ? "Rotated" : "Due"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{itemLabel}.</p>
        <button
          type="button"
          onClick={() => {
            setRotated(!rotated);
            if (!rotated) onRotate?.();
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {rotated ? "Undo" : "Mark rotated"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {rotated
            ? "Done. Wash the old toy before it goes back in the bin."
            : "A bored dog looks like a difficult dog, so rotate on time."}
        </p>
      </div>
    );
  }
);

export default EnrichmentRotationRow;
