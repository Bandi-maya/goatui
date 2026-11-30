"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The demo orreries. */
export interface StargazerOrreryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const StargazerOrreryRow = React.forwardRef<HTMLDivElement, StargazerOrreryRowProps>(
  function StargazerOrreryRow(
    {
      className,
      options = ["The brass orrery","The wooden one","The pocket one"],
      initialOption = "The brass orrery",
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
          <p className="text-sm font-medium text-foreground">The demo orreries</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            under glass
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The orreries come out for the planet chat; the desk winds one before every evening talk.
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
            ? option + ": " + (({ "The brass orrery":"the showpiece; the gears steal the talk every time.","The wooden one":"the sturdy one; the school groups can touch it.","The pocket one":"the little one; it lives in the volunteer's waistcoat." } as Record<string, string>)[option] ?? "")
            : 'Pick the orrery for the evening; the first talk is at seven.'}
        </p>
      </div>
    );
  }
);

export default StargazerOrreryRow;
