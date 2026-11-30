"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE } from "./bento-shared";

export interface GroceryGroup {
  name: string;
  items: string;
  price: number;
}

export interface GroceryRunBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  groups?: GroceryGroup[];
  /** Currency prefix for prices. Default "₹". */
  currency?: string;
  leftTitle?: string;
  leftAmount?: string;
  leftDetail?: string;
}

/** Grocery run bento: aisle groups with prices and a running estimate. */
const GroceryRunBento = React.forwardRef<HTMLElement, GroceryRunBentoProps>(
  (
    {
      headerIcon,
      title = "Saturday grocery run",
      subtitle = "14 items across 3 aisles",
      groups = [
        { name: "Vegetables", items: "Tomatoes, beans, coriander", price: 180 },
        { name: "Dairy", items: "Milk 2L, curd, paneer", price: 260 },
        { name: "Staples", items: "Rice 5 kg, tur dal, atta", price: 720 },
      ],
      currency = "₹",
      leftTitle = "Left from last week",
      leftAmount = "₹340 under budget",
      leftDetail = "Carry it to the festival sweet fund",
      className,
      ...props
    },
    ref
  ) => {
    const total = groups.reduce((n, g) => n + g.price, 0);
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Grocery run" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{title}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{subtitle}</span>
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold tabular-nums text-foreground">~{currency}{total}</span>
        </div>

        {groups.map((g) => (
          <div key={g.name} className={cn(BENTO_TILE, "min-w-0 p-4")}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{g.name}</span>
              <span className="text-xs font-bold tabular-nums text-foreground">{currency}{g.price}</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-foreground">{g.items}</p>
          </div>
        ))}

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{leftTitle}</span>
          <p className="mt-1.5 text-xs font-semibold text-foreground">{leftAmount}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{leftDetail}</p>
        </div>
      </section>
    );
  }
);
GroceryRunBento.displayName = "GroceryRunBento";

export { GroceryRunBento };
