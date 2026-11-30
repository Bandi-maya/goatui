"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A puncture sorted at the roadside. */
export interface TyreChangeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  options?: string[];
  notes?: string[];
}

export const TyreChangeRow = React.forwardRef<HTMLDivElement, TyreChangeRowProps>(
  function TyreChangeRow(
    {
      className,
      price = "£35",
      options = ["I have a spare", "No spare in the boot"],
      notes = [
        "your spare goes on and the flat rides in the van for repair",
        "the van carries common sizes, or it's a short tow to the tyre depot",
      ],
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Tyre change</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            from {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Flat tyre? Tell us what's in the boot and the right kit comes out.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o, i) => (
            <button
              key={o}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {options[picked]}: {notes[picked]}.
        </p>
      </div>
    );
  }
);

export default TyreChangeRow;
