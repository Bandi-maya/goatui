"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpendCategoryTileProps {
  category: string;
  amount: number;
  /** Share of total spend, 0 to 100. */
  share: number;
  /** Change against last period, in percent. */
  change?: number;
  currency?: string;
  locale?: string;
  onSelect?: () => void;
  selected?: boolean;
  className?: string;
}

/** Spend in one category. The change is written with direction ("up 8 percent") and the tile is a button when onSelect is given. */
function SpendCategoryTile({ category, amount, share, change, currency = "USD", locale = "en-US", onSelect, selected, className }: SpendCategoryTileProps) {
  const body = (
    <>
      <span className="block text-xs text-muted-foreground">{category}</span>
      <span className="block text-xl font-semibold tabular-nums text-foreground">{new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(amount)}</span>
      <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(0, Math.min(100, share))}%` }} /></span>
      <span className="mt-1 block text-xs text-muted-foreground">{Math.round(share)} percent of spend{change !== undefined && change !== 0 ? `, ${change > 0 ? "up" : "down"} ${Math.abs(change)} percent` : change === 0 ? ", no change" : ""}</span>
    </>
  );
  const cls = cn("block w-full rounded-2xl border bg-card p-4 text-left text-card-foreground", selected ? "border-primary" : "border-border", className);
  return onSelect
    ? <button type="button" aria-pressed={selected} onClick={onSelect} className={cn(cls, "min-h-11 transition-[transform,background-color] hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none")}>{body}</button>
    : <div className={cls}>{body}</div>;
}

export { SpendCategoryTile };
