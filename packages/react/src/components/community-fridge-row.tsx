"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The community fridge: when it is open and what it is short of. */
export interface CommunityFridgeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  place?: string;
  hours?: string;
  lowOn?: string[];
  wellStocked?: string[];
}

export const CommunityFridgeRow = React.forwardRef<HTMLDivElement, CommunityFridgeRowProps>(
  function CommunityFridgeRow(
    {
      className,
      place = "Orchard Lane community centre",
      hours = "Mon - Sat, 9 AM - 1 PM",
      lowOn = ["Milk", "Bread", "Tinned tomatoes"],
      wellStocked = ["Apples", "Pasta"],
      ...props
    },
    ref
  ) {
    const [bringing, setBringing] = React.useState<string | null>(null);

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
          <p className="text-sm font-medium text-foreground">Community fridge</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {hours}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{place}</p>
        <p className="mt-2 text-xs font-medium text-foreground">Running low on</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {lowOn.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={bringing === item}
              onClick={() => setBringing(item)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                bringing === item ? "bg-primary text-primary-foreground" : "bg-warning/10 text-warning hover:bg-warning/15"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Well stocked: {wellStocked.join(", ")}</p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bringing
            ? `Lovely, the fridge team will watch for ${bringing.toLowerCase()} tomorrow.`
            : "Tap anything you can bring; take what you need, leave what you can."}
        </p>
      </div>
    );
  }
);

export default CommunityFridgeRow;
