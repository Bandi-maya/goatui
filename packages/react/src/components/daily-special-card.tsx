"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Chef's daily special with an available-until line. */
export interface DailySpecialCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd"> {
  dish?: string;
  note?: string;
  price?: number;
  usualPrice?: number;
  availableUntil?: string;
  onAdd?: () => void;
}

export const DailySpecialCard = React.forwardRef<HTMLDivElement, DailySpecialCardProps>(
  function DailySpecialCard(
    {
      className,
      dish = "Andhra chilli chicken",
      note = "Chef Ramesh's Sunday recipe - fiery, with curry leaves.",
      price = 289,
      usualPrice = 340,
      availableUntil = "9 PM today",
      onAdd,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-warning">
          Today's special
        </span>
        <h4 className="mt-2 font-serif text-lg text-foreground">{dish}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{note}</p>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
          <span className="text-sm tabular-nums">
            <span className="font-semibold text-foreground">{fmtIN(price)}</span>{" "}
            <span className="text-xs text-muted-foreground line-through">{fmtIN(usualPrice)}</span>
            <span className="ml-1.5 text-[11px] text-muted-foreground">till {availableUntil}</span>
          </span>
          <button
            type="button"
            onClick={onAdd}
            className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Add
          </button>
        </div>
      </div>
    );
  }
);

export default DailySpecialCard;
