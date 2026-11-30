"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The house balls. */
export interface LaneroomBallRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LaneroomBallRow = React.forwardRef<HTMLDivElement, LaneroomBallRowProps>(
  function LaneroomBallRow(
    {
      className,
      options = ["The 8-pounder","The 12","The 15"],
      initialOption = "The 12",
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
          <p className="text-sm font-medium text-foreground">The house balls</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the rack
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          House balls run light to heavy; the right weight is the one that swings, not muscled.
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
            ? option + ": " + (({ "The 8-pounder":"light enough for the small bowlers; grins guaranteed.","The 12":"the middle of the rack; most hands settle here.","The 15":"the serious shelf; league hands only." } as Record<string, string>)[option] ?? "")
            : 'Pick a ball; shoes come after, always.'}
        </p>
      </div>
    );
  }
);

export default LaneroomBallRow;
