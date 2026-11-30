"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReturnShippingCostTileProps extends Base {
  /** Who pays for the return label. */
  paidBy: "seller" | "buyer";
  /** Cost when the buyer pays. */
  cost?: number;
  /** Formats an amount. Default is US dollars with cents. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Return shipping cost tile. Says Free return or You pay. */
export const ReturnShippingCostTile = React.forwardRef<HTMLDivElement, ReturnShippingCostTileProps>(({ paidBy, cost = 0, format = fmt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Return shipping"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{paidBy === "seller" ? "Free return" : `You pay ${format(cost)}`}</p>
      <p className="m-0 text-xs text-muted-foreground">{paidBy === "seller" ? "The seller covers the label" : "Taken from your refund"}</p>
    </div>
  );
});
ReturnShippingCostTile.displayName = "ReturnShippingCostTile";
