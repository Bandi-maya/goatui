"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The secateurs. */
export interface GardenshedSecateursRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const GardenshedSecateursRow = React.forwardRef<HTMLDivElement, GardenshedSecateursRowProps>(
  function GardenshedSecateursRow(
    {
      className,
      options = ["The bypass pair","The anvil pair","The old pair"],
      initialOption = "The bypass pair",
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
          <p className="text-sm font-medium text-foreground">The secateurs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the hook
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The secateurs hang on the hook; the pick is which pair goes in the pocket.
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
            ? option + ": " + (({ "The bypass pair":"the bypass pair; a clean cut on the green stems.","The anvil pair":"the anvil pair; it takes the hard old wood.","The old pair":"the old pair; the spring is soft but the edge is keen." } as Record<string, string>)[option] ?? "")
            : 'Pick a pair; the snipping starts.'}
        </p>
      </div>
    );
  }
);

export default GardenshedSecateursRow;
