"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KitItem {
  item: string;
  price: string;
}

/** Bands, straps and bottles at the desk shop. */
export interface KitShopRowProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: KitItem[];
  note?: string;
}

const DEFAULT_ITEMS: KitItem[] = [
  { item: "Resistance band set", price: "£12" },
  { item: "Lifting straps", price: "£8" },
  { item: "Steel water bottle", price: "£10" },
];

export const KitShopRow = React.forwardRef<HTMLDivElement, KitShopRowProps>(
  function KitShopRow(
    {
      className,
      items = DEFAULT_ITEMS,
      note = "Members take 10% off everything at the desk.",
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The kit shop</p>
          <button
            type="button"
            aria-expanded={shown}
            onClick={() => setShown((v) => !v)}
            className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
          >
            {shown ? "Hide the shelf" : "See the shelf"}
          </button>
        </div>
        {shown && (
          <dl className="mt-2 space-y-1">
            {items.map((entry) => (
              <div key={entry.item} className="flex items-center justify-between rounded-md bg-muted px-3 py-1.5 text-xs">
                <dt className="text-foreground">{entry.item}</dt>
                <dd className="tabular-nums font-medium text-foreground">{entry.price}</dd>
              </div>
            ))}
          </dl>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown ? note : "A small shelf by the desk, restocked monthly."}
        </p>
      </div>
    );
  }
);

export default KitShopRow;
