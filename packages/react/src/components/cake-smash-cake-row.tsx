"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A matching mini for the little one to destroy. */
export interface CakeSmashCakeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const CakeSmashCakeRow = React.forwardRef<HTMLDivElement, CakeSmashCakeRowProps>(
  function CakeSmashCakeRow(
    {
      className,
      note = "a matching mini for the little one to destroy - same flavour, no tears",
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
          <p className="text-sm font-medium text-foreground">The smash cake</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            for the baby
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
          {added ? "Smash cake added" : "Add the smash cake"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "Mini added; it arrives in its own little box, camera-ready."
            : "The big cake stays photo-perfect while the small one takes the hit."}
        </p>
      </div>
    );
  }
);

export default CakeSmashCakeRow;
