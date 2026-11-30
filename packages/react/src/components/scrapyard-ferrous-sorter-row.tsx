"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The mounds. */
export interface ScrapyardFerrousSorterRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ScrapyardFerrousSorterRow = React.forwardRef<HTMLDivElement, ScrapyardFerrousSorterRowProps>(
  function ScrapyardFerrousSorterRow(
    {
      className,
      options = ["The ferrous mound","The non-ferrous mound","The mixed mound"],
      initialOption = "The ferrous mound",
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
          <p className="text-sm font-medium text-foreground">The mounds</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            down the yard
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every load leaving the plate needs a home; the desk picks which mound it tips on.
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
            ? option + ": " + (({ "The ferrous mound":"the iron one; it feeds the shear all week.","The non-ferrous mound":"the bright one; the good stuff lands here.","The mixed mound":"the Saturday one; a bit of everything till the hand sort." } as Record<string, string>)[option] ?? "")
            : 'Pick the mound; the driver gets the nod.'}
        </p>
      </div>
    );
  }
);

export default ScrapyardFerrousSorterRow;
