"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Drop-in visits for cats, on their terms. */
export interface CatVisitRowProps extends React.HTMLAttributes<HTMLDivElement> {
  base?: string;
  twoVisit?: string;
  includes?: string;
}

export const CatVisitRow = React.forwardRef<HTMLDivElement, CatVisitRowProps>(
  function CatVisitRow(
    {
      className,
      base = "£12 a visit",
      twoVisit = "£20 a day for two",
      includes = "food topped up, litter sorted, and play if your cat is in the mood",
      ...props
    },
    ref
  ) {
    const [twice, setTwice] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Cat visits</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {twice ? twoVisit : base}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Cats stay happiest at home. Each visit is {includes}.
        </p>
        <button
          type="button"
          aria-pressed={twice}
          onClick={() => setTwice((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            twice ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {twice ? "Two visits a day" : "Add a second daily visit"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {twice
            ? "Morning and evening, so mealtimes stay familiar."
            : "One visit a day suits most cats; shy ones often prefer it."}
        </p>
      </div>
    );
  }
);

export default CatVisitRow;
