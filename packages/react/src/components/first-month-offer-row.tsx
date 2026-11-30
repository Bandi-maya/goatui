"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FirstMonthOfferRowProps extends Base {
  /** First month price text, for example "$1". */
  firstMonthPrice: string;
  /** Price after the first month, for example "$89". */
  thenPrice: string;
}

/** First month offer row. Shows the first month price and the price after. */
export const FirstMonthOfferRow = React.forwardRef<HTMLDivElement, FirstMonthOfferRowProps>(({ firstMonthPrice, thenPrice, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "First month offer"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">then {thenPrice} a month</p>
      </div>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15 tabular-nums">First month {firstMonthPrice}</span>
    </div>
  );
});
FirstMonthOfferRow.displayName = "FirstMonthOfferRow";
