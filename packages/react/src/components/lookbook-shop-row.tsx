"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export interface LookItem {
  id: string;
  name: string;
  priceLabel: string;
  spot: { top: string; left: string };
}

/** Shop-the-look row: an outfit frame with numbered hotspots and the pieces in it. */
export interface LookbookShopRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShop"> {
  lookName?: string;
  items?: LookItem[];
  onShop?: (ids: string[]) => void;
}

export const LookbookShopRow = React.forwardRef<HTMLDivElement, LookbookShopRowProps>(
  function LookbookShopRow(
    {
      className,
      lookName = "Monsoon layer-up",
      items = [
        { id: "jacket", name: "Waxed field jacket", priceLabel: "Rs 4,990", spot: { top: "22%", left: "46%" } },
        { id: "tee", name: "Slub cotton tee", priceLabel: "Rs 990", spot: { top: "52%", left: "50%" } },
        { id: "boots", name: "Gum-sole boots", priceLabel: "Rs 3,490", spot: { top: "82%", left: "44%" } },
      ],
      onShop,
      ...props
    },
    ref
  ) {
    const [active, setActive] = React.useState(items[0]?.id);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Shop the look</p>
        <div className="mt-3 flex gap-3">
          <div className="relative h-44 w-32 shrink-0 overflow-hidden rounded-md border border-border bg-gradient-to-b from-border/60 to-border">
            <span className="absolute inset-x-4 top-6 bottom-10 rounded-t-full bg-card/70" aria-hidden="true" />
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                onClick={() => setActive(item.id)}
                style={item.spot}
                className={cn(
                  "absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border text-[10px] font-medium tabular-nums transition-colors",
                  active === item.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{lookName}</p>
            <ul className="mt-2 space-y-1.5">
              {items.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActive(item.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs transition-colors",
                      active === item.id
                        ? "border-primary bg-primary/10"
                        : "border-transparent bg-transparent hover:border-border"
                    )}
                  >
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-border text-[10px] tabular-nums">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-foreground">{item.name}</span>
                    <span className="shrink-0 text-muted-foreground tabular-nums">{item.priceLabel}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onShop?.(items.map((i) => i.id))}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
            >
              Add all 3 to cart <ArrowRightIcon className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    );
  }
);

export default LookbookShopRow;
