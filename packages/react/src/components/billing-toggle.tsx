"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BillingToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: "monthly" | "yearly";
  defaultValue?: "monthly" | "yearly";
  onValueChange?: (value: "monthly" | "yearly") => void;
  /** Shown beside Yearly, e.g. "Save 20%". */
  savingsLabel?: string;
  "aria-label"?: string;
}

/** Monthly or yearly switch for pricing pages. Radio semantics with arrow-key support. */
const BillingToggle = React.forwardRef<HTMLDivElement, BillingToggleProps>(
  ({ value, defaultValue = "monthly", onValueChange, savingsLabel, className, "aria-label": ariaLabel = "Billing period", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value ?? inner;
    const set = (v: "monthly" | "yearly") => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    const opts = [["monthly", "Monthly"], ["yearly", "Yearly"]] as const;
    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
            e.preventDefault();
            set(current === "monthly" ? "yearly" : "monthly");
          }
        }}
        className={cn("inline-flex rounded-full border border-border bg-muted p-1 text-xs", className)}
        {...props}
      >
        {opts.map(([v, label]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={current === v}
            tabIndex={current === v ? 0 : -1}
            onClick={() => set(v)}
            className={cn("min-h-9 cursor-pointer rounded-full px-4 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", current === v ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
          >
            {label}
            {v === "yearly" && savingsLabel && <span className="ml-1.5 text-success">{savingsLabel}</span>}
          </button>
        ))}
      </div>
    );
  }
);
BillingToggle.displayName = "BillingToggle";

export { BillingToggle };
