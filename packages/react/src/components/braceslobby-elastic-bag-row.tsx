"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The elastic bags. */
export interface BraceslobbyElasticBagRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BraceslobbyElasticBagRow = React.forwardRef<HTMLDivElement, BraceslobbyElasticBagRowProps>(
  function BraceslobbyElasticBagRow(
    {
      className,
      options = ["The panda pack","The fox pack","The plain pack"],
      initialOption = "The panda pack",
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
          <p className="text-sm font-medium text-foreground">The elastic bags</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            at the desk
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The elastic bags live at the desk for the between-visit fixes; the animals make the medicine go down.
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
            ? option + ": " + (({ "The panda pack":"the strong ones; the kids know the panda means business.","The fox pack":"the medium pull; the favourite by a mile.","The plain pack":"no mascot; for the teenagers who are over it." } as Record<string, string>)[option] ?? "")
            : 'Pick the bags for the desk; the first tightening is at nine.'}
        </p>
      </div>
    );
  }
);

export default BraceslobbyElasticBagRow;
