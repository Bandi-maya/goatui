"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The counter string. */
export interface CheesemongerTwineRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const CheesemongerTwineRow = React.forwardRef<HTMLDivElement, CheesemongerTwineRowProps>(
  function CheesemongerTwineRow(
    {
      className,
      options = ["The butcher's twine","The raffia","The striped cotton"],
      initialOption = "The butcher's twine",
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
          <p className="text-sm font-medium text-foreground">The counter string</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the hook
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The counter string hangs on the hook by the till; the desk ties every parcel with a neat loop.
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
            ? option + ": " + (({ "The butcher's twine":"the strong one; holds a whole truckle's worth of wedges.","The raffia":"the rustic one; the hamper orders ask for it by name.","The striped cotton":"the pretty one; the gift parcels all get it." } as Record<string, string>)[option] ?? "")
            : 'Pick the string for the hook front; the parcels start at nine.'}
        </p>
      </div>
    );
  }
);

export default CheesemongerTwineRow;
