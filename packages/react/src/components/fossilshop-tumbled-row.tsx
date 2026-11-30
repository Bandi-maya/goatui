"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The tumbled stones. */
export interface FossilshopTumbledRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const FossilshopTumbledRow = React.forwardRef<HTMLDivElement, FossilshopTumbledRowProps>(
  function FossilshopTumbledRow(
    {
      className,
      options = ["Tiger's eye","Snowflake obsidian","Amethyst"],
      initialOption = "Tiger's eye",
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
          <p className="text-sm font-medium text-foreground">Tumbled stones</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            bowl by the till
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Tumbled smooth for weeks in the barrel; sold by the little bag.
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
            ? option + ": " + (({ "Tiger's eye":"the golden one; first pick of most pockets.","Snowflake obsidian":"black with grey snow; the geology teacher's bag.","Amethyst":"the violet one; the bowl empties first every week." } as Record<string, string>)[option] ?? "")
            : 'Pick a stone; the bags are the size of a fist.'}
        </p>
      </div>
    );
  }
);

export default FossilshopTumbledRow;
