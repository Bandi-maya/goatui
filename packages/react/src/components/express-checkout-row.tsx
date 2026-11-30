"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExpressOption {
  id: string;
  label: string;
}

export interface ExpressCheckoutRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: ExpressOption[];
  dividerLabel?: string;
  onExpress?: (id: ExpressOption["id"]) => void;
}

const DEFAULT_OPTIONS: ExpressOption[] = [
  { id: "upi", label: "UPI" },
  { id: "paytm", label: "Paytm" },
  { id: "gpay", label: "GPay" },
];

const ExpressCheckoutRow = React.forwardRef<HTMLDivElement, ExpressCheckoutRowProps>(
  ({ className, options = DEFAULT_OPTIONS, dividerLabel = "or continue with card", onExpress, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-3 gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onExpress?.(o.id)}
            className="rounded-md border border-border bg-foreground py-2 text-xs font-semibold text-background transition-opacity hover:opacity-85"
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2" aria-hidden>
        <span className="h-px flex-1 bg-border" />
        <span className="text-[11px] text-muted-foreground">{dividerLabel}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    </div>
  )
);
ExpressCheckoutRow.displayName = "ExpressCheckoutRow";

export { ExpressCheckoutRow };
