"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PricePerCupTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Bag price. */
  price: number;
  /** Bag weight in grams. */
  bagGrams: number;
  /** Dose per cup in grams. Default 18. */
  gramsPerCup?: number;
  currency?: string;
  locale?: string;
  /** Café price per cup, to compare with. */
  cafePrice?: number;
}

/** Cost per cup from bag price, bag weight and dose. The app passes the numbers, nothing is fetched. */
export const PricePerCupTile = React.forwardRef<HTMLDivElement, PricePerCupTileProps>(({ price, bagGrams, gramsPerCup = 18, currency = "USD", locale = "en-US", cafePrice, className, label, ...props }, ref) => {
  const money = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const cups = gramsPerCup > 0 ? Math.floor(bagGrams / gramsPerCup) : 0;
  const per = cups > 0 ? price / cups : 0;
  const saved = cafePrice !== undefined && cups > 0 ? cafePrice - per : undefined;
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-48 gap-0.5 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label ?? "Per cup"}</span>
      <span className="text-2xl font-bold tabular-nums text-foreground">{cups > 0 ? money(per) : "-"}</span>
      <span className="text-xs tabular-nums text-muted-foreground">{cups} cups from {bagGrams} g at {gramsPerCup} g</span>
      {saved !== undefined && <span className={cn("text-xs font-medium tabular-nums", saved >= 0 ? "text-success" : "text-warning")}>{saved >= 0 ? `${money(saved)} less than a café` : `${money(-saved)} more than a café`}</span>}
    </div>
  );
});
PricePerCupTile.displayName = "PricePerCupTile";
