"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The kids' periscopes. */
export interface AquariumPeriscopeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const AquariumPeriscopeRow = React.forwardRef<HTMLDivElement, AquariumPeriscopeRowProps>(
  function AquariumPeriscopeRow(
    {
      className,
      options = ["The ray tank","The shark tank","The kelp forest"],
      initialOption = "The ray tank",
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
          <p className="text-sm font-medium text-foreground">The kids' periscopes</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by the rail
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The kids' periscopes stand by the rail; the desk points them at a different tank each day.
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
            ? option + ": " + (({ "The ray tank":"the flattest customers; the periscope sees them glide over the sand.","The shark tank":"the thrill; worth the queue at weekends.","The kelp forest":"the slow one; the fish hide in the fronds." } as Record<string, string>)[option] ?? "")
            : 'Pick the tank for the periscopes; the doors open at ten.'}
        </p>
      </div>
    );
  }
);

export default AquariumPeriscopeRow;
