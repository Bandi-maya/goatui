"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Extra pets from the same home walk for less. */
export interface MultiPetDiscountRowProps extends React.HTMLAttributes<HTMLDivElement> {
  first?: string;
  extra?: string;
  togetherTotal?: string;
  extraPet?: string;
}

export const MultiPetDiscountRow = React.forwardRef<HTMLDivElement, MultiPetDiscountRowProps>(
  function MultiPetDiscountRow(
    {
      className,
      first = "£18 for the first dog",
      extra = "£6 each after that",
      togetherTotal = "£24 for both, walked together",
      extraPet = "Pepper",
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
          <p className="text-sm font-medium text-foreground">More than one pet?</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            save on every extra
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Housemates walk together: {first}, then {extra}.
        </p>
        <button
          type="button"
          aria-pressed={added}
          onClick={() => setAdded((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            added ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {added ? extraPet + " added" : "Add " + extraPet + " to the walk"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {added
            ? "That makes " + togetherTotal + "."
            : "Up to three from one home, as long as they already get along."}
        </p>
      </div>
    );
  }
);

export default MultiPetDiscountRow;
