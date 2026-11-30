"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The board wall. */
export interface EdgewaxDeckRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const EdgewaxDeckRow = React.forwardRef<HTMLDivElement, EdgewaxDeckRowProps>(
  function EdgewaxDeckRow(
    {
      className,
      options = ["The carver","The twin tip","The powder deck"],
      initialOption = "The carver",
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
          <p className="text-sm font-medium text-foreground">The board wall</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            rental fleet
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Three boards cover nearly everyone who walks in; the rest of the wall is for regulars.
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
            ? option + ": " + (({ "The carver":"holds an edge on the hard stuff; the safe first pick.","The twin tip":"rides both ways; the park crowd asks for it.","The powder deck":"wide nose, short tail; only comes out on the big days." } as Record<string, string>)[option] ?? "")
            : 'Pick a board; boots get sized at the bench next.'}
        </p>
      </div>
    );
  }
);

export default EdgewaxDeckRow;
