"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Where the monogram goes. */
export interface AtelierMonogramRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const AtelierMonogramRow = React.forwardRef<HTMLDivElement, AtelierMonogramRowProps>(
  function AtelierMonogramRow(
    {
      className,
      options = ["Cuff","Chest","Inside collar"],
      initialOption = "Cuff",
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
          <p className="text-sm font-medium text-foreground">Monogram</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            two letters
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Small initials, worked by hand; a shirt leaves here knowing its owner.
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
            ? option + ": " + (option === "Cuff" ? "a glimpse at the wrist; the classic spot." : 
              option === "Chest" ? "pocket height, left side; bolder than most ask for." : 
              
              "for the owner alone; laundry day is easier too.")
            : "Pick a spot; the hoop is ready when you are."}
        </p>
      </div>
    );
  }
);

export default AtelierMonogramRow;
