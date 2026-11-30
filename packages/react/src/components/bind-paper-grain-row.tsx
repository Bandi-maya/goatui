"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The grain of the paper, checked before folding. */
export interface BindPaperGrainRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BindPaperGrainRow = React.forwardRef<HTMLDivElement, BindPaperGrainRowProps>(
  function BindPaperGrainRow(
    {
      className,
      options = ["Long grain","Short grain"],
      initialOption = "Long grain",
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
          <p className="text-sm font-medium text-foreground">Paper grain</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            run to the spine
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Paper folds and lies flat along its grain; against it, it fights back forever.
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
            ? option + ": " + (option === "Long grain" ? "runs to the spine; the book opens flat and stays open." :
              "runs across; the pages will spring shut and the spine will crack.")
            : "Pick a grain; fold a corner and see which way it wants to go."}
        </p>
      </div>
    );
  }
);

export default BindPaperGrainRow;
