"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The changing village: family cubicles, baby change, costume dryer. */
export interface ChangingVillageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  features?: string[];
  where?: string;
}

const DEFAULT_FEATURES = [
  "Twelve family cubicles",
  "Two baby change benches",
  "Costume spin dryer",
  "Buggy park by the door",
];

export const ChangingVillageRow = React.forwardRef<HTMLDivElement, ChangingVillageRowProps>(
  function ChangingVillageRow(
    {
      className,
      features = DEFAULT_FEATURES,
      where = "straight through reception, on the left",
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
          <p className="text-sm font-medium text-foreground">Changing village</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {checked}/{features.length} noted
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Find it {where}.</p>
        <div className="mt-2 space-y-1.5">
          {features.map((feature) => {
            const on = checked > features.indexOf(feature) || false;
            return (
              <button
                key={feature}
                type="button"
                aria-pressed={on}
                onClick={() => setChecked(on ? features.indexOf(feature) : features.indexOf(feature) + 1)}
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
            ? "All noted. Everything is free to use."
            : "Tick what you will use and we will point you the right way."}
        </p>
      </div>
    );
  }
);

export default ChangingVillageRow;
