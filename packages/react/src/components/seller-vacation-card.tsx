"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SellerVacationCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  returnLabel?: string;
  note?: string;
  onChange?: (onHold: boolean) => void;
}

const SellerVacationCard = React.forwardRef<HTMLDivElement, SellerVacationCardProps>(
  (
    {
      className,
      returnLabel = "Back on 15 Dec",
      note = "Listings stay visible but buyers see a dispatch delay banner. Open orders still need shipping.",
      onChange,
      ...props
    },
    ref
  ) => {
    const [onHold, setOnHold] = React.useState(false);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border bg-card p-3 sm:p-4 transition-colors",
          onHold ? "border-warning/50 bg-warning/5" : "border-border",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-foreground">
              {onHold ? `Shop on hold - ${returnLabel.toLowerCase()}` : "Put the shop on hold"}
            </span>
            <span className="block text-[11px] text-muted-foreground">{note}</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={onHold}
            aria-label="Shop holiday mode"
            onClick={() => {
              const next = !onHold;
              setOnHold(next);
              onChange?.(next);
            }}
            className={cn(
              "relative h-5 w-9 shrink-0 rounded-full transition-colors",
              onHold ? "bg-warning" : "bg-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
                onHold ? "left-[1.125rem]" : "left-0.5"
              )}
            />
          </button>
        </div>
      </div>
    );
  }
);
SellerVacationCard.displayName = "SellerVacationCard";

export { SellerVacationCard };
