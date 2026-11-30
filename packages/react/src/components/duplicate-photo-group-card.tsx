"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrashIcon } from "../lib/icons";

/** A detected duplicate set: keep the best, delete the rest. */
export interface DuplicatePhotoGroupCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResolve"> {
  duplicateCount?: number;
  reclaimMb?: number;
  onResolve?: () => void;
  onReview?: () => void;
}

export const DuplicatePhotoGroupCard = React.forwardRef<HTMLDivElement, DuplicatePhotoGroupCardProps>(
  function DuplicatePhotoGroupCard(
    { className, duplicateCount = 4, reclaimMb = 18, onResolve, onReview, ...props },
    ref
  ) {
    const [resolved, setResolved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex -space-x-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                aria-hidden="true"
                className="h-10 w-10 rounded-md border border-card bg-gradient-to-br from-primary/30 to-warning/30"
                style={{ transform: `translateY(${i * 2}px)` }}
              />
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground tabular-nums">
              {duplicateCount} near-identical shots
            </p>
            <p className="text-xs text-muted-foreground tabular-nums">
              Keeping the sharpest frees {reclaimMb} MB
            </p>
          </div>
        </div>
        {resolved ? (
          <p role="status" className="mt-3 inline-flex items-center gap-1.5 text-sm text-success">
            <TrashIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Kept the best, moved {duplicateCount - 1} to trash
          </p>
        ) : (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setResolved(true);
                onResolve?.();
              }}
              className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
            >
              Keep best, delete rest
            </button>
            <button
              type="button"
              onClick={onReview}
              className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
            >
              Review
            </button>
          </div>
        )}
      </div>
    );
  }
);

export default DuplicatePhotoGroupCard;
