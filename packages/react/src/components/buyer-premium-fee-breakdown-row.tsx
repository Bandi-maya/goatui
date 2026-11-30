"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BuyerPremiumFeeBreakdownRowProps extends Base {
  /** Hammer price text. */
  hammer: string;
  /** Buyer premium text with its rate, for example "$135.00 (25%)". */
  premium: string;
  /** Other fees text. */
  fees?: string;
  /** Total text, worked out by the auction system. */
  total: string;
}

/** Buyer premium and fee breakdown. Shows each amount as given and the total. */
export const BuyerPremiumFeeBreakdownRow = React.forwardRef<HTMLDivElement, BuyerPremiumFeeBreakdownRowProps>(({ hammer, premium, fees, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Fee breakdown"}</p>
      <dl className="m-0 mt-1 grid gap-0.5 text-sm tabular-nums">
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Hammer price</dt><dd className="m-0 text-foreground">{hammer}</dd></div>
        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Buyer premium</dt><dd className="m-0 text-foreground">{premium}</dd></div>
        {fees && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Other fees</dt><dd className="m-0 text-foreground">{fees}</dd></div>}
        <div className="flex justify-between gap-3 border-t border-border pt-1 font-bold"><dt className="text-foreground">Total</dt><dd className="m-0 text-foreground">{total}</dd></div>
      </dl>
    </div>
  );
});
BuyerPremiumFeeBreakdownRow.displayName = "BuyerPremiumFeeBreakdownRow";
