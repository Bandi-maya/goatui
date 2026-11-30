"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The last frost date for the plot. */
export interface SproutFrostDateRowProps extends React.HTMLAttributes<HTMLDivElement> {
  date?: string;
  note?: string;
}

export const SproutFrostDateRow = React.forwardRef<HTMLDivElement, SproutFrostDateRowProps>(
  function SproutFrostDateRow(
    {
      className,
      date = "the second week of May",
      note = "tender stock stays under glass till then",
      ...props
    },
    ref
  ) {
    const [noted, setNoted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Last frost</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            tender stock
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The plot's last frost is {date}; {note}.
        </p>
        <button
          type="button"
          aria-pressed={noted}
          onClick={() => setNoted((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            noted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {noted ? "On the calendar" : "Put it on the calendar"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {noted
            ? "Marked; the fleece still lives by the door for the odd late one."
            : "Tomatoes, courgettes and beans all wait for it."}
        </p>
      </div>
    );
  }
);

export default SproutFrostDateRow;
