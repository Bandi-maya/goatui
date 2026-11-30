"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Mid-walk hello: a photo and a line from the walker. */
export interface WalkPhotoUpdateRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSeen"> {
  petName?: string;
  walkerName?: string;
  captionLabel?: string;
  timeLabel?: string;
  onSeen?: () => void;
}

export const WalkPhotoUpdateRow = React.forwardRef<HTMLDivElement, WalkPhotoUpdateRowProps>(
  function WalkPhotoUpdateRow(
    {
      className,
      petName = "Sample Dog",
      walkerName = "Sample Walker",
      captionLabel = "Found the good stick at the park",
      timeLabel = "12 min ago",
      onSeen,
      ...props
    },
    ref
  ) {
    const [seen, setSeen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <div
            role="img"
            aria-label={`Photo of ${petName} on a walk`}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground"
          >
            Photo
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{captionLabel}</p>
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              {walkerName}, {timeLabel}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSeen(true);
            onSeen?.();
          }}
          disabled={seen}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            seen
              ? "bg-success/10 text-success"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {seen && <CheckIcon className="h-3.5 w-3.5" aria-hidden />}
          {seen ? "Seen" : "Mark as seen"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {seen
            ? `${walkerName} knows you saw ${petName}.`
            : "Photos land here as the walk happens."}
        </p>
      </div>
    );
  }
);

export default WalkPhotoUpdateRow;
