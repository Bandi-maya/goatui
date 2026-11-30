"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

/** Nudge to confirm or clear wishes that have sat untouched for months. */
export interface WishlistFreshnessNudgeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onStill" | "onRemove"> {
  itemName?: string;
  addedLabel?: string;
  onStill?: () => void;
  onRemove?: () => void;
}

export const WishlistFreshnessNudgeRow = React.forwardRef<HTMLDivElement, WishlistFreshnessNudgeRowProps>(
  function WishlistFreshnessNudgeRow(
    {
      className,
      itemName = "Mechanical keyboard",
      addedLabel = "added 8 months ago",
      onStill,
      onRemove,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"still" | "removed" | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning">
          <RefreshIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          {state ? (
            <p className="text-sm text-foreground" role="status">
              {state === "still" ? `${itemName} stays on your list.` : `${itemName} removed from your list.`}
            </p>
          ) : (
            <>
              <p className="truncate text-sm text-foreground">
                Still want <span className="font-medium">{itemName}</span>?
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">{addedLabel}</p>
            </>
          )}
        </div>
        {state ? null : (
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setState("still");
                onStill?.();
              }}
              className="rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground"
            >
              Still want it
            </button>
            <button
              type="button"
              onClick={() => {
                setState("removed");
                onRemove?.();
              }}
              className="rounded-md border border-border bg-transparent px-2.5 py-1.5 text-xs text-muted-foreground hover:border-destructive/50"
            >
              Remove
            </button>
          </div>
        )}
      </div>
    );
  }
);

export default WishlistFreshnessNudgeRow;
