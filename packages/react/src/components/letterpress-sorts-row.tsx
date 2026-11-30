"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The sorts. */
export interface LetterpressSortsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LetterpressSortsRow = React.forwardRef<HTMLDivElement, LetterpressSortsRowProps>(
  function LetterpressSortsRow(
    {
      className,
      options = ["The e box","The a box","The thins"],
      initialOption = "The e box",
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
          <p className="text-sm font-medium text-foreground">The sorts</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the case
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The sorts wait in the case; the devil picks which box gets topped up first.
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
            ? option + ": " + (({ "The e box":"the e box; it empties before any other.","The a box":"the a box; a close second on a wordy job.","The thins":"the thins; thin spaces for the tight lines." } as Record<string, string>)[option] ?? "")
            : 'Pick a box; the case gets topped up.'}
        </p>
      </div>
    );
  }
);

export default LetterpressSortsRow;
