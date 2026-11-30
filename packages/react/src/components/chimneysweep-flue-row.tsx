"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The flues. */
export interface ChimneysweepFlueRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ChimneysweepFlueRow = React.forwardRef<HTMLDivElement, ChimneysweepFlueRowProps>(
  function ChimneysweepFlueRow(
    {
      className,
      options = ["The lined ones","The brick ones","The twin-wall"],
      initialOption = "The lined ones",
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
          <p className="text-sm font-medium text-foreground">The flues</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by size and sort
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The flues on the day's work list sort into three kinds; the desk picks the kind before the kit goes out.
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
            ? option + ": " + (({ "The lined ones":"the modern ones; a smaller brush and a gentle hand.","The brick ones":"the old ones; they take the full-size brush.","The twin-wall":"the shiny ones; the new stoves all vent through them." } as Record<string, string>)[option] ?? "")
            : "Pick the flue kind for the day's work; the brush size follows."}
        </p>
      </div>
    );
  }
);

export default ChimneysweepFlueRow;
