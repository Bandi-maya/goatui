"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The sticks. */
export interface LetterpressStickRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LetterpressStickRow = React.forwardRef<HTMLDivElement, LetterpressStickRowProps>(
  function LetterpressStickRow(
    {
      className,
      options = ["The long one","The short one","The knee"],
      initialOption = "The long one",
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
          <p className="text-sm font-medium text-foreground">The sticks</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the stone
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The sticks lie on the stone; the pick is which one sets the lines.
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
            ? option + ": " + (({ "The long one":"the long one; full measure for the poster work.","The short one":"the short one; it lives in the apron pocket.","The knee":"the knee; it tightens the line without a mark." } as Record<string, string>)[option] ?? "")
            : 'Pick a stick; the lines get set.'}
        </p>
      </div>
    );
  }
);

export default LetterpressStickRow;
