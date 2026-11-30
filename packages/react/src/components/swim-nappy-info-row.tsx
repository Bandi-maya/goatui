"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Swim nappies for the littlest swimmers. */
export interface SwimNappyInfoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rule?: string;
  price?: string;
  sizes?: string;
}

export const SwimNappyInfoRow = React.forwardRef<HTMLDivElement, SwimNappyInfoRowProps>(
  function SwimNappyInfoRow(
    {
      className,
      rule = "Under-3s, and older children who need them, swim in a two-part swim nappy.",
      price = "£2 each at reception",
      sizes = "sizes 2 to 6, plus reusable wraps",
      ...props
    },
    ref
  ) {
    const [packed, setPacked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Swim nappies</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">{rule}</p>
        <p className="mt-1 text-xs text-muted-foreground">We stock {sizes}, so a forgotten one never ends the visit.</p>
        <button
          type="button"
          aria-pressed={packed}
          onClick={() => setPacked((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            packed ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {packed ? "On your packing note" : "Add to my packing note"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {packed ? "Noted. Reception will have your size by the desk." : "Ordinary nappies swell and are not allowed in the water."}
        </p>
      </div>
    );
  }
);

export default SwimNappyInfoRow;
