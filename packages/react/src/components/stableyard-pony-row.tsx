"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The lesson ponies. */
export interface StableyardPonyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const StableyardPonyRow = React.forwardRef<HTMLDivElement, StableyardPonyRowProps>(
  function StableyardPonyRow(
    {
      className,
      options = ["Biscuit","Treacle","Old Clover"],
      initialOption = "Biscuit",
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
          <p className="text-sm font-medium text-foreground">The lesson ponies</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            for today's lessons
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The lesson ponies wait in their stables; the yard desk picks which one leads the morning rides.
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
            ? option + ": " + (({ "Biscuit":"the steady one; every first lesson starts on Biscuit.","Treacle":"the cheeky one; fast off the leg for the confident riders.","Old Clover":"the wise one; twenty years of lessons and never a wrong step." } as Record<string, string>)[option] ?? "")
            : 'Pick the pony for the first lesson; the riders arrive at ten.'}
        </p>
      </div>
    );
  }
);

export default StableyardPonyRow;
