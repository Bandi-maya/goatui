"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The constellation bingo sheets. */
export interface StargazerBingoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const StargazerBingoRow = React.forwardRef<HTMLDivElement, StargazerBingoRowProps>(
  function StargazerBingoRow(
    {
      className,
      options = ["The winter sky","The summer sky","The southern guests"],
      initialOption = "The winter sky",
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
          <p className="text-sm font-medium text-foreground">The constellation bingo sheets</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            kids' table
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The bingo sheets sit on the kids' table; spotting five constellations wins a cheer at closing.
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
            ? option + ": " + (({ "The winter sky":"Orion front and centre; the easiest sheet to finish.","The summer sky":"the triangle and the teapot; the late-sunset sheet.","The southern guests":"the hard one; low on the horizon and worth the wait." } as Record<string, string>)[option] ?? "")
            : "Pick the sheet for the kids' table; the sky darkens by six."}
        </p>
      </div>
    );
  }
);

export default StargazerBingoRow;
