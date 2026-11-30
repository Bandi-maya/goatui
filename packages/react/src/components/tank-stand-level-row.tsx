"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** The stand: level and rated for the filled weight. */
export interface TankStandLevelRowProps extends React.HTMLAttributes<HTMLDivElement> {
  ratedKg?: number;
}

export const TankStandLevelRow = React.forwardRef<HTMLDivElement, TankStandLevelRowProps>(
  function TankStandLevelRow({ className, ratedKg = 120, ...props }, ref) {
    const [checked, setChecked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The stand</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            safety first
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A full tank is furniture that weighs like a piano; the stand is rated to{" "}
          <span className="tabular-nums">{ratedKg}</span> kg.
        </p>
        <button
          type="button"
          aria-pressed={checked}
          onClick={() => setChecked((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            checked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {checked ? "Level and rated" : "Check the level"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked
            ? "Level on the wedge, mat under the tank, weight within the rating."
            : "Spirit level across both ways before a drop goes in."}
        </p>
      </div>
    );
  }
);

export default TankStandLevelRow;
