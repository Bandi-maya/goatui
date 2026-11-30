"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PurchaseHistoryRowProps extends Base {
  name: string;
  shop: string;
  /** Date text, passed in. */
  date: string;
  /** Price text, passed in, for example "$24.00". */
  price: string;
  quantity?: number;
  onRebuy?: () => void;
}

/** One past purchase with shop, date, quantity and price. */
export const PurchaseHistoryRow = React.forwardRef<HTMLDivElement, PurchaseHistoryRowProps>(({ name, shop, date, price, quantity, onRebuy, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? name}</p><p className="m-0 truncate text-xs text-muted-foreground">{shop} {"\u00b7"} {date}{quantity ? ` \u00b7 x${quantity}` : ""}</p></div>
    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</span>
    {onRebuy && <button type="button" onClick={onRebuy} aria-label={`Buy ${name} again`} className="h-8 shrink-0 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Buy again</button>}
  </div>
));
PurchaseHistoryRow.displayName = "PurchaseHistoryRow";
