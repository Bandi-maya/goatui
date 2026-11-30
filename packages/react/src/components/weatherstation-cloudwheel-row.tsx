"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The cloud wheel. */
export interface WeatherstationCloudwheelRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const WeatherstationCloudwheelRow = React.forwardRef<HTMLDivElement, WeatherstationCloudwheelRowProps>(
  function WeatherstationCloudwheelRow(
    {
      className,
      options = ["The cumulus","The cirrus","The nimbus"],
      initialOption = "The cumulus",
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
          <p className="text-sm font-medium text-foreground">The cloud wheel</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by the window
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The cloud wheel sits by the window; visitors spin it to name what they see.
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
            ? option + ": " + (({ "The cumulus":"the fluffy one; fair-weather cotton wool.","The cirrus":"the wispy one; high and feathery.","The nimbus":"the grey one; the rain carrier." } as Record<string, string>)[option] ?? "")
            : 'Pick the cloud on the wheel; the window does the rest.'}
        </p>
      </div>
    );
  }
);

export default WeatherstationCloudwheelRow;
