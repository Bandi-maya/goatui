"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How the new key gets its cuts. */
export interface KeycutCutMethodRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const KeycutCutMethodRow = React.forwardRef<HTMLDivElement, KeycutCutMethodRowProps>(
  function KeycutCutMethodRow(
    {
      className,
      options = ["Duplicate","Cut to code","Sight read"],
      initialOption = "Duplicate",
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
          <p className="text-sm font-medium text-foreground">The cut</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            three ways in
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A copy, a code or a worn original each want a different path to the same key.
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
            ? option + ": " + (option === "Duplicate" ? "traced off the original; two minutes when the original is true." : 
              option === "Cut to code" ? "the number off the lock or the card; the machine dials it in." :
              "depths read off a worn key by eye; the old hands still do it.")
            : "Pick a method; the vise is already wiped."}
        </p>
      </div>
    );
  }
);

export default KeycutCutMethodRow;
