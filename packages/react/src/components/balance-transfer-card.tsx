"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Move this loan to a lower rate elsewhere; shows what the switch saves after fees. */
export interface BalanceTransferCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onStart"> {
  currentRateLabel?: string;
  offeredRateLabel?: string;
  netSavingsLabel?: string;
  feeLabel?: string;
  onStart?: () => void;
}

export const BalanceTransferCard = React.forwardRef<HTMLDivElement, BalanceTransferCardProps>(
  function BalanceTransferCard(
    {
      className,
      currentRateLabel = "9.10%",
      offeredRateLabel = "8.35%",
      netSavingsLabel = "Rs 2.4 lakh",
      feeLabel = "Rs 11,800 processing + legal",
      onStart,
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
        <p className="font-serif text-lg text-foreground">Balance transfer offer</p>
        <div className="mt-3 flex items-center gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Your rate</p>
            <p className="text-lg font-medium text-foreground tabular-nums">{currentRateLabel}</p>
          </div>
          <ArrowRightIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Sample Bank offers</p>
            <p className="text-lg font-medium text-success tabular-nums">{offeredRateLabel}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs text-muted-foreground">Net savings</p>
            <p className="text-lg font-medium text-foreground tabular-nums">{netSavingsLabel}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <p className="text-xs text-muted-foreground">After {feeLabel}, over the remaining tenure.</p>
          <button
            type="button"
            onClick={onStart}
            className="ml-auto shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Start transfer
          </button>
        </div>
      </div>
    );
  }
);

export default BalanceTransferCard;
