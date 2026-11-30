"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The bead tubes. */
export interface HaberdashBeadRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const HaberdashBeadRow = React.forwardRef<HTMLDivElement, HaberdashBeadRowProps>(
  function HaberdashBeadRow(
    {
      className,
      options = ["The wooden","The glass","The pearl"],
      initialOption = "The wooden",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">The bead tubes</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the spinner rack
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The bead tubes stand in the spinner rack; the desk faces the day's pick forward for the crafters.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The wooden":"the light ones; the school holiday projects empty the tube.","The glass":"the sparkly ones; the jewellery makers count them out.","The pearl":"the wedding ones; sold by the dozen, treasured by the box." } as Record<string, string>)[option] ?? "")
            : 'Pick the beads for the rack front; the crafters come in after school.'}
        </p>
      </div>
    );
  }
);

export default HaberdashBeadRow;
