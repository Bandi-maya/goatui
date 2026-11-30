"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Send to the readers who actually open. */
export interface ListSegmentSizeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSend"> {
  segmentLabel?: string;
  sizeLabel?: string;
  totalLabel?: string;
  onSend?: () => void;
}

export const ListSegmentSizeRow = React.forwardRef<HTMLDivElement, ListSegmentSizeRowProps>(
  function ListSegmentSizeRow(
    {
      className,
      segmentLabel = "Engaged readers",
      sizeLabel = "2,140",
      totalLabel = "4,210",
      onSend,
      ...props
    },
    ref
  ) {
    const [queued, setQueued] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{segmentLabel}</p>
          <span className="text-xs tabular-nums text-muted-foreground">{sizeLabel} of {totalLabel}</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">Opened at least one of the last four issues.</p>
        <button
          type="button"
          onClick={() => {
            setQueued(!queued);
            if (!queued) onSend?.();
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            queued
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {queued ? "Queued for this segment" : "Send to this segment"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {queued
            ? "Queued. The rest of the list sits this one out."
            : "Segment sends keep the rest of the list fresh."}
        </p>
      </div>
    );
  }
);

export default ListSegmentSizeRow;
