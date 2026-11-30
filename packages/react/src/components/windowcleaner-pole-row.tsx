"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The poles. */
export interface WindowcleanerPoleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const WindowcleanerPoleRow = React.forwardRef<HTMLDivElement, WindowcleanerPoleRowProps>(
  function WindowcleanerPoleRow(
    {
      className,
      options = ["The short one","The middle one","The long reach"],
      initialOption = "The short one",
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
          <p className="text-sm font-medium text-foreground">The poles</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the rack
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The poles hang on the rack by the door; the desk reaches for the one the day's houses call for.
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
            ? option + ": " + (({ "The short one":"the bungalow one; light enough for all day.","The middle one":"the everyday one; most of the round takes it.","The long reach":"the tall one; the old rectory windows need every foot." } as Record<string, string>)[option] ?? "")
            : 'Pick the pole for the day; the brushes screw on either end.'}
        </p>
      </div>
    );
  }
);

export default WindowcleanerPoleRow;
