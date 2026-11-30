"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The furnaces. */
export interface OasthouseFurnaceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const OasthouseFurnaceRow = React.forwardRef<HTMLDivElement, OasthouseFurnaceRowProps>(
  function OasthouseFurnaceRow(
    {
      className,
      options = ["The low one","The fierce one","The spare"],
      initialOption = "The low one",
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
          <p className="text-sm font-medium text-foreground">The furnaces</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            under the floor
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The furnaces sit under the floor; the pick is which one takes the night.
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
            ? option + ": " + (({ "The low one":"the low one; a gentle glow for the first hours.","The fierce one":"the fierce one; it bites when the lots come up wet.","The spare":"the spare; its door was reseated last month." } as Record<string, string>)[option] ?? "")
            : 'Pick a furnace; the night begins.'}
        </p>
      </div>
    );
  }
);

export default OasthouseFurnaceRow;
