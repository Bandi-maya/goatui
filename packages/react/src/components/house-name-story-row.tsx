"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The story behind the house name. */
export interface HouseNameStoryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  houseName?: string;
  story?: string;
  year?: string;
}

export const HouseNameStoryRow = React.forwardRef<HTMLDivElement, HouseNameStoryRowProps>(
  function HouseNameStoryRow(
    {
      className,
      houseName = "Damson Cottage",
      story = "Named for the damson orchard that filled the plot when the house was built. One original tree still fruits by the back gate.",
      year = "built 1911",
      ...props
    },
    ref
  ) {
    const [read, setRead] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{houseName}</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {year}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">{story}</p>
        <button
          type="button"
          aria-pressed={read}
          onClick={() => setRead((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            read ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {read ? "Story read" : "Mark the story as read"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {read
            ? "The sellers leave a jar of damson jam for every buyer."
            : "Every old house name has one; ask the sellers about theirs."}
        </p>
      </div>
    );
  }
);

export default HouseNameStoryRow;
