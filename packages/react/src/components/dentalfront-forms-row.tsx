"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The medical history forms. */
export interface DentalfrontFormsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const DentalfrontFormsRow = React.forwardRef<HTMLDivElement, DentalfrontFormsRowProps>(
  function DentalfrontFormsRow(
    {
      className,
      options = ["The adult forms","The child forms","The update sheets"],
      initialOption = "The adult forms",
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
          <p className="text-sm font-medium text-foreground">The medical history forms</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the spike
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The medical history forms sit on the spike at the desk end; the desk keeps the three piles straight for whoever calls in.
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
            ? option + ": " + (({ "The adult forms":"the long ones; new joiners fill them in the corner chairs.","The child forms":"the bright ones; a grown-up signs the bottom line.","The update sheets":"the short ones; the regulars tick what has changed." } as Record<string, string>)[option] ?? "")
            : 'Pick the pile to top up; Mondays empty them fastest.'}
        </p>
      </div>
    );
  }
);

export default DentalfrontFormsRow;
