"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Member pricing line: what members pay versus the listed price. */
export interface LoyaltyMemberPriceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onJoin"> {
  memberPriceLabel?: string;
  regularPriceLabel?: string;
  savingsLabel?: string;
  programName?: string;
  onJoin?: () => void;
}

export const LoyaltyMemberPriceRow = React.forwardRef<HTMLDivElement, LoyaltyMemberPriceRowProps>(
  function LoyaltyMemberPriceRow(
    {
      className,
      memberPriceLabel = "Rs 1,790",
      regularPriceLabel = "Rs 1,990",
      savingsLabel = "Save Rs 200",
      programName = "Goat Club",
      onJoin,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-primary/40 bg-primary/10 p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-xl font-medium text-foreground tabular-nums">{memberPriceLabel}</p>
          <p className="text-sm text-muted-foreground line-through tabular-nums">{regularPriceLabel}</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success tabular-nums">
            {savingsLabel}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          with <span className="font-medium text-foreground">{programName}</span> membership
        </p>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <button
            type="button"
            onClick={onJoin}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Join free <ArrowRightIcon className="h-3 w-3" />
          </button>
          <p className="text-xs text-muted-foreground">Members also earn 2x points on this order.</p>
        </div>
      </div>
    );
  }
);

export default LoyaltyMemberPriceRow;
