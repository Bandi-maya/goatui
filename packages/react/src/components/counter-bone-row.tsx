"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Bone in or bone out. */
export interface CounterBoneRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pre-picked option for demos; null starts unpicked. */
  initialBone?: string | null;
}

export const CounterBoneRow = React.forwardRef<HTMLDivElement, CounterBoneRowProps>(
  function CounterBoneRow({ className, initialBone = "Bone in", ...props }, ref) {
    const options = ["Bone in", "Bone out"];
    const [bone, setBone] = React.useState<string | null>(initialBone);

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
          <p className="text-sm font-medium text-foreground">Bone in or out</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            your call
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Same joint either way; the boning takes a minute at the counter.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={bone === o}
              onClick={() => setBone(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                bone === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bone === "Bone in"
            ? "Bone in: more flavour, a little longer in the oven."
            : bone === "Bone out"
              ? "Bone out: easy carving, tidy slices, the bones go in your stock bag."
              : "In or out; the bones never go to waste either way."}
        </p>
      </div>
    );
  }
);

export default CounterBoneRow;
