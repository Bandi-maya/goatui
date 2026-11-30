"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Lift the hatch, look at the bilge, log it before you cast off. */
export interface BilgePumpCheckRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheck"> {
  boatName?: string;
  lastCheckLabel?: string;
  onCheck?: (dry: boolean) => void;
}

export const BilgePumpCheckRow = React.forwardRef<HTMLDivElement, BilgePumpCheckRowProps>(
  function BilgePumpCheckRow(
    {
      className,
      boatName = "Sample Boat",
      lastCheckLabel = "last checked 3 days ago",
      onCheck,
      ...props
    },
    ref
  ) {
    const [checked, setChecked] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Bilge check, {boatName}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{lastCheckLabel}.</p>
        <div className="mt-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setChecked(true);
              onCheck?.(true);
            }}
            disabled={checked}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            {checked ? "Checked, dry" : "Dry, pump tested"}
          </button>
          <button
            type="button"
            onClick={() => onCheck?.(false)}
            disabled={checked}
            className="rounded-md border border-destructive/40 bg-transparent px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            Water found
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked
            ? "Logged for today. Cast off when ready."
            : "Thirty seconds now beats a phone call later."}
        </p>
      </div>
    );
  }
);

export default BilgePumpCheckRow;
