"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The thumb inserts. */
export interface LaneroomInsertRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LaneroomInsertRow = React.forwardRef<HTMLDivElement, LaneroomInsertRowProps>(
  function LaneroomInsertRow(
    {
      className,
      options = ["Rubber","Urethane","The textured one"],
      initialOption = "Rubber",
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
          <p className="text-sm font-medium text-foreground">Thumb inserts</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            pro shop corner
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A drilled ball gets a thumb insert; the corner drawer keeps three feels.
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
            ? option + ": " + (({ "Rubber":"soft grip on the way out; the steady favourite.","Urethane":"firm and quick off the thumb; the hook bowlers pick it.","The textured one":"extra bite; the sweaty-palm special." } as Record<string, string>)[option] ?? "")
            : 'Pick an insert; the drill press is next door.'}
        </p>
      </div>
    );
  }
);

export default LaneroomInsertRow;
