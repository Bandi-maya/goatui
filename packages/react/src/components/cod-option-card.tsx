"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CodOptionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  fee?: number;
  limit?: number;
  currency?: string;
  note?: string;
  selected?: boolean;
  onChange?: (selected: boolean) => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const CodOptionCard = React.forwardRef<HTMLDivElement, CodOptionCardProps>(
  (
    {
      className,
      fee = 50,
      limit = 50000,
      currency = "Rs ",
      note = "Keep exact change ready. The courier cannot break large notes.",
      selected = false,
      onChange,
      ...props
    },
    ref
  ) => {
    const [on, setOn] = React.useState(selected);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border bg-card p-3 sm:p-5 transition-colors",
          on ? "border-primary" : "border-border",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={on}
            onChange={(e) => {
              setOn(e.target.checked);
              onChange?.(e.target.checked);
            }}
            className="h-3.5 w-3.5 accent-current"
          />
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-lg text-foreground">Cash on delivery</span>
            <span className="block text-xs text-muted-foreground">
              <span className="tabular-nums">+{format(fee, currency)}</span> fee, up to{" "}
              <span className="tabular-nums">{format(limit, currency)}</span> per order
            </span>
          </span>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium",
              on ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {on ? "Selected" : "Available"}
          </span>
        </label>
        {on ? (
          <p className="mt-2 border-t border-dashed border-border pt-2 text-[11px] text-muted-foreground">
            {note}
          </p>
        ) : null}
      </div>
    );
  }
);
CodOptionCard.displayName = "CodOptionCard";

export { CodOptionCard };
