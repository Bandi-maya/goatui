"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Large print and dyslexia-friendly shelves. */
export interface LargePrintCollectionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  where?: string;
  features?: string[];
}

const DEFAULT_FEATURES = [
  "Large print novels and non-fiction",
  "Dyslexia-friendly type and tinted paper",
  "Calibre audio players to borrow",
];

export const LargePrintCollectionRow = React.forwardRef<HTMLDivElement, LargePrintCollectionRowProps>(
  function LargePrintCollectionRow(
    {
      className,
      where = "the bay by the lift on the ground floor",
      features = DEFAULT_FEATURES,
      ...props
    },
    ref
  ) {
    const [checked, setChecked] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Easier reading shelves</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {checked}/{features.length} noted
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Find them in {where}.</p>
        <div className="mt-2 space-y-1.5">
          {features.map((feature, i) => {
            const on = checked > i;
            return (
              <button
                key={feature}
                type="button"
                aria-pressed={on}
                onClick={() => setChecked(on ? i : i + 1)}
                className={cn(
                  "w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  on ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
                )}
              >
                {feature}
              </button>
            );
          })}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked === features.length
            ? "All noted. Staff can order any title in large print on request."
            : "Tick what sounds useful and we will point you to the right bay."}
        </p>
      </div>
    );
  }
);

export default LargePrintCollectionRow;
