"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which pressing this copy is. */
export interface GroovePressingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const GroovePressingRow = React.forwardRef<HTMLDivElement, GroovePressingRowProps>(
  function GroovePressingRow(
    {
      className,
      options = ["First pressing","Reissue","180 gram"],
      initialOption = "First pressing",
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
          <p className="text-sm font-medium text-foreground">Pressing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            read the dead wax
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Two copies of the same record can be different animals; the dead wax says which.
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
            ? option + ": " + (option === "First pressing" ? "the original run; the matrix numbers match the book." : 
              option === "Reissue" ? "the new cut; quieter vinyl, sometimes a kinder master." :
              "heavy in the hand and flat on the platter.")
            : "Pick a pressing; the lamp by the deck is for reading the runout."}
        </p>
      </div>
    );
  }
);

export default GroovePressingRow;
