"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pin inspiration looks to the order. */
export interface StitchStyleBoardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  looks?: number;
}

export const StitchStyleBoardRow = React.forwardRef<HTMLDivElement, StitchStyleBoardRowProps>(
  function StitchStyleBoardRow({ className, looks = 3, ...props }, ref) {
    const [pinned, setPinned] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The style board</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            pin away
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Pin the looks you like; the board stays with the pattern the whole way.
        </p>
        <button
          type="button"
          aria-pressed={pinned}
          onClick={() => setPinned((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            pinned ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {pinned ? "Look pinned" : "Pin a look"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pinned
            ? looks + " looks pinned to the order; we talk through them at the bench."
            : "Nothing pinned yet; bring pictures, we are not proud."}
        </p>
      </div>
    );
  }
);

export default StitchStyleBoardRow;
