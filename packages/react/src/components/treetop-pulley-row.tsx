"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The zip pulleys. */
export interface TreetopPulleyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const TreetopPulleyRow = React.forwardRef<HTMLDivElement, TreetopPulleyRowProps>(
  function TreetopPulleyRow(
    {
      className,
      options = ["The green pair","The blue pair","The training one"],
      initialOption = "The green pair",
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
          <p className="text-sm font-medium text-foreground">The zip pulleys</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the kit bin
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The zip pulleys clip onto the cable and carry each guest down the big zip; the desk issues them in pairs.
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
            ? option + ": " + (({ "The green pair":"the workhorses; freshly oiled this morning.","The blue pair":"the spares; out when the greens are on the cable.","The training one":"the desk demo model; the click is half the briefing." } as Record<string, string>)[option] ?? "")
            : 'Pick the pulleys for the kit bin; the first group is at the gate.'}
        </p>
      </div>
    );
  }
);

export default TreetopPulleyRow;
