"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StitchYardage {
  label: string;
  note: string;
}

/** How much cloth a garment takes, off the roll. */
export interface StitchFabricYardageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  yardages?: StitchYardage[];
  /** Pre-picked garment for demos; null starts unpicked. */
  initialYardage?: string | null;
}

export const StitchFabricYardageRow = React.forwardRef<HTMLDivElement, StitchFabricYardageRowProps>(
  function StitchFabricYardageRow(
    {
      className,
      yardages = [
        { label: "Shirt", note: "two and a half yards off the roll" },
        { label: "Trousers", note: "a yard and a half, cut generous" },
        { label: "Jacket", note: "three yards with a spare for repairs" },
        { label: "Dress", note: "four yards, more for a full skirt" },
      ],
      initialYardage = "Jacket",
      ...props
    },
    ref
  ) {
    const [pick, setPick] = React.useState<string | null>(initialYardage);
    const current = yardages.find((y) => y.label === pick);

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
          <p className="text-sm font-medium text-foreground">Fabric yardage</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            from the roll
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Pick the garment; we say what it takes before the shears come out.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {yardages.map((y) => (
            <button
              key={y.label}
              type="button"
              aria-pressed={pick === y.label}
              onClick={() => setPick(y.label)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                pick === y.label ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {y.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.label + ": " + current.note + "." : "Pick a garment for the yardage."}
        </p>
      </div>
    );
  }
);

export default StitchFabricYardageRow;
