"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Arrange a friendly to fill an empty weekend. */
export interface FriendlyRequestRowProps extends React.HTMLAttributes<HTMLDivElement> {
  date?: string;
  clubs?: string[];
}

export const FriendlyRequestRow = React.forwardRef<HTMLDivElement, FriendlyRequestRowProps>(
  function FriendlyRequestRow(
    {
      className,
      date = "the free Sunday on the 22nd",
      clubs = ["Larkhill United", "Portway Old Boys", "The Railway Arms XI"],
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(null);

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
          <p className="text-sm font-medium text-foreground">Fancy a friendly?</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {date}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          No fixture {date}. Three local sides owe us a game; pick one and the sec makes the call.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {clubs.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Friendlies keep the squad sharp and the bar takings healthy."
            : clubs[picked] + " it is. The sec rings their sec tonight; teas are on us."}
        </p>
      </div>
    );
  }
);

export default FriendlyRequestRow;
