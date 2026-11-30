"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The ergs. */
export interface RowingclubErgRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const RowingclubErgRow = React.forwardRef<HTMLDivElement, RowingclubErgRowProps>(
  function RowingclubErgRow(
    {
      className,
      options = ["The new one","The old one","The spare"],
      initialOption = "The new one",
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
          <p className="text-sm font-medium text-foreground">The ergs</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the clubroom
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The ergs wait in the clubroom; the crew picks which one warms the legs.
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
            ? option + ": " + (({ "The new one":"the new one; smooth rail, honest numbers.","The old one":"the old one; it rattles but it tells the truth.","The spare":"the spare; it lives by the window for overflow days." } as Record<string, string>)[option] ?? "")
            : 'Pick an erg; the session starts.'}
        </p>
      </div>
    );
  }
);

export default RowingclubErgRow;
