"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Checked out but the bags stay: your storage claim ticket. */
export interface LuggageStorageRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCollect"> {
  tagId?: string;
  bagCount?: number;
  storedAtLabel?: string;
  collectByLabel?: string;
  onCollect?: () => void;
}

export const LuggageStorageRow = React.forwardRef<HTMLDivElement, LuggageStorageRowProps>(
  function LuggageStorageRow(
    {
      className,
      tagId = "TAG-221",
      bagCount = 2,
      storedAtLabel = "11:05 AM",
      collectByLabel = "9 PM",
      onCollect,
      ...props
    },
    ref
  ) {
    const [collected, setCollected] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Luggage storage</p>
          <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground">
            {tagId}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {bagCount} bags stored at {storedAtLabel}. Collect by {collectByLabel} with this tag.
        </p>
        {!collected ? (
          <button
            type="button"
            onClick={() => {
              setCollected(true);
              onCollect?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Mark collected
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Bags collected. Safe onward trip.
          </p>
        )}
      </div>
    );
  }
);

export default LuggageStorageRow;
