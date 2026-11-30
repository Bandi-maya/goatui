"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Two lists look like duplicates; offer to merge them. */
export interface WishlistMergePromptRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onMerge" | "onKeep"> {
  listA?: string;
  listB?: string;
  overlapCount?: number;
  onMerge?: () => void;
  onKeep?: () => void;
}

export const WishlistMergePromptRow = React.forwardRef<HTMLDivElement, WishlistMergePromptRowProps>(
  function WishlistMergePromptRow(
    {
      className,
      listA = "Birthday 2026",
      listB = "Birthday wishes",
      overlapCount = 5,
      onMerge,
      onKeep,
      ...props
    },
    ref
  ) {
    const [decided, setDecided] = React.useState<"merged" | "kept" | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-warning/40 bg-warning/10 p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {decided ? (
          <p className="text-sm text-foreground" role="status">
            {decided === "merged"
              ? `Merged into one list; ${overlapCount} duplicates folded.`
              : "Kept as two separate lists."}
          </p>
        ) : (
          <>
            <p className="text-sm text-foreground">
              <span className="font-medium">{listA}</span> and <span className="font-medium">{listB}</span> share{" "}
              {overlapCount} items. Merge them?
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDecided("merged");
                  onMerge?.();
                }}
                className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
              >
                Merge lists
              </button>
              <button
                type="button"
                onClick={() => {
                  setDecided("kept");
                  onKeep?.();
                }}
                className="rounded-md border border-border bg-transparent px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/50"
              >
                Keep both
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default WishlistMergePromptRow;
