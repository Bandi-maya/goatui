"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What lives inside the filter. */
export interface TankFilterMediaRowProps extends React.HTMLAttributes<HTMLDivElement> {
  media?: string[];
  /** Pre-picked medium for demos; null starts unpicked. */
  initialMedia?: string | null;
}

export const TankFilterMediaRow = React.forwardRef<HTMLDivElement, TankFilterMediaRowProps>(
  function TankFilterMediaRow(
    {
      className,
      media = ["Sponge", "Carbon", "Ceramic rings"],
      initialMedia = "Sponge",
      ...props
    },
    ref
  ) {
    const [pick, setPick] = React.useState<string | null>(initialMedia);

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
          <p className="text-sm font-medium text-foreground">Filter media</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            rinse in tank water
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Rinse in the old tank water, never the tap; the good bacteria hate chlorine.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {media.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={pick === m}
              onClick={() => setPick(m)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                pick === m ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pick !== null
            ? pick + ": " + (pick === "Sponge" ? "the workhorse; squeeze it out monthly." : pick === "Carbon" ? "swap monthly, it stops working quietly." : "home for the bacteria; almost never touched.")
            : "Pick a medium to see how it is kept."}
        </p>
      </div>
    );
  }
);

export default TankFilterMediaRow;
