"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The size of the disc. */
export interface GrooveFormatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const GrooveFormatRow = React.forwardRef<HTMLDivElement, GrooveFormatRowProps>(
  function GrooveFormatRow(
    {
      className,
      options = ["Seven-inch","LP","Double LP"],
      initialOption = "LP",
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
          <p className="text-sm font-medium text-foreground">Format</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            size matters
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Size decides what fits the shelf and what fits the night.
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
            ? option + ": " + (option === "Seven-inch" ? "two songs and a picture sleeve; the singles box is full of them." : 
              option === "LP" ? "the album as it was sequenced; sides turned at the right moment." :
              "spread out and gatefold; the long records breathe here.")
            : "Pick a format; the counter has a mat for each."}
        </p>
      </div>
    );
  }
);

export default GrooveFormatRow;
