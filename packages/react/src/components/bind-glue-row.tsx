"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The adhesive for the spine. */
export interface BindGlueRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BindGlueRow = React.forwardRef<HTMLDivElement, BindGlueRowProps>(
  function BindGlueRow(
    {
      className,
      options = ["PVA","Wheat paste","Hide glue"],
      initialOption = "PVA",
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
          <p className="text-sm font-medium text-foreground">The adhesive</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            flexible when dry
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A spine glue must flex for fifty years; a hard glue cracks the first winter.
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
            ? option + ": " + (option === "PVA" ? "flexible when dry and forgiving to reverse; the modern standard." : 
              option === "Wheat paste" ? "slow and kind; the conservator's choice for old paper." :
              "hot and strong but brittle; kept for the spines that never open flat.")
            : "Pick an adhesive; the pot is warm and the brush is clean."}
        </p>
      </div>
    );
  }
);

export default BindGlueRow;
