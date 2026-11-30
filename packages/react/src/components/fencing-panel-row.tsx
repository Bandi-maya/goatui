"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The panels. */
export interface FencingPanelRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const FencingPanelRow = React.forwardRef<HTMLDivElement, FencingPanelRowProps>(
  function FencingPanelRow(
    {
      className,
      options = ["The lap","The closeboard","The slatted"],
      initialOption = "The lap",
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
          <p className="text-sm font-medium text-foreground">The panels</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the racks
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The panels stand on the racks by style; the desk matches the panel to the quote.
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
            ? option + ": " + (({ "The lap":"the workhorse; most gardens get the lap.","The closeboard":"the sturdy one; feather boards on rails.","The slatted":"the fancy one; light through the gaps." } as Record<string, string>)[option] ?? "")
            : 'Pick the panel style; the quote follows it.'}
        </p>
      </div>
    );
  }
);

export default FencingPanelRow;
