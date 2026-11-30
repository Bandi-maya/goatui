"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A display tier for height that nobody eats. */
export interface CakeDummyTierRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const CakeDummyTierRow = React.forwardRef<HTMLDivElement, CakeDummyTierRowProps>(
  function CakeDummyTierRow(
    {
      className,
      note = "need height for the photos? A dummy tier adds a floor nobody eats",
      ...props
    },
    ref
  ) {
    const [added, setAdded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The dummy tier</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            for the photos
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? "Dummy tier added" : "Add a dummy tier"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "One dummy tier, iced to match; it stacks and travels like the real thing."
            : "Same look, less cake: handy when the guest list is small."}
        </p>
      </div>
    );
  }
);

export default CakeDummyTierRow;
