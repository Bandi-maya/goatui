"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The first dance, and when the floor opens up. */
export interface FirstDanceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  time?: string;
  song?: string;
  joinNote?: string;
}

export const FirstDanceRow = React.forwardRef<HTMLDivElement, FirstDanceRowProps>(
  function FirstDanceRow(
    {
      className,
      time = "eight o'clock",
      song = "At Last, the Etta James one",
      joinNote = "join in after the first verse — the band will wave everyone on",
      ...props
    },
    ref
  ) {
    const [stance, setStance] = React.useState<string | null>(null);
    const options = ["Watching from the bar", "First on the floor"];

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
          <p className="text-sm font-medium text-foreground">First dance</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {time}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {song}: {joinNote}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={stance === o}
              onClick={() => setStance(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                stance === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {stance === null
            ? "The floor's tiny. Enthusiasm counts for more than footwork."
            : stance === "First on the floor"
              ? "Good. The couple need a brave few for the second verse."
              : "Fair enough. Somebody has to hold the drinks."}
        </p>
      </div>
    );
  }
);

export default FirstDanceRow;
