"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Ways into the water for every body. */
export interface PoolAccessOptionsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  deskNote?: string;
}

const DEFAULT_OPTIONS = [
  "Step-free sloping entry into the small pool",
  "Poolside hoist on request",
  "Submersible pod chair for the main pool",
];

export const PoolAccessOptionsRow = React.forwardRef<HTMLDivElement, PoolAccessOptionsRowProps>(
  function PoolAccessOptionsRow(
    {
      className,
      options = DEFAULT_OPTIONS,
      deskNote = "Mention what you need at reception and a trained member of the team will help, no advance notice needed.",
      ...props
    },
    ref
  ) {
    const [expanded, setExpanded] = React.useState<number | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Getting into the water</p>
        <div className="mt-2 space-y-1.5">
          {options.map((option, i) => (
            <button
              key={option}
              type="button"
              aria-pressed={expanded === i}
              onClick={() => setExpanded(expanded === i ? null : i)}
              className={cn(
                "w-full rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                expanded === i ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {option}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {expanded !== null ? deskNote : "Tap an option for how it works on the day."}
        </p>
      </div>
    );
  }
);

export default PoolAccessOptionsRow;
