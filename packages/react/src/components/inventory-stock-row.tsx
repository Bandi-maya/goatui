"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StockItem {
  id: string;
  sku: string;
  name: string;
  stock: number;
  lowAt: number;
}

export interface InventoryStockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRestock"> {
  items?: StockItem[];
  onRestock?: (id: StockItem["id"]) => void;
}

const DEFAULT_ITEMS: StockItem[] = [
  { id: "is-1", sku: "CUSH-IND-40", name: "Indigo cushion cover 40cm", stock: 22, lowAt: 5 },
  { id: "is-2", sku: "CUSH-MUS-40", name: "Mustard cushion cover 40cm", stock: 3, lowAt: 5 },
  { id: "is-3", sku: "CUSH-ROS-45", name: "Rose cushion cover 45cm", stock: 0, lowAt: 5 },
];

const InventoryStockRow = React.forwardRef<HTMLDivElement, InventoryStockRowProps>(
  ({ className, items = DEFAULT_ITEMS, onRestock, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">Inventory</h3>
        <span className="text-[11px] tabular-nums text-muted-foreground">
          {items.filter((i) => i.stock <= i.lowAt).length} low
        </span>
      </div>
      <ul className="mt-2 divide-y divide-dashed divide-border">
        {items.map((i) => {
          const out = i.stock === 0;
          const low = !out && i.stock <= i.lowAt;
          return (
            <li key={i.id} className="flex items-center gap-3 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{i.name}</span>
                <span className="block font-mono text-[10px] tabular-nums text-muted-foreground">{i.sku}</span>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
                  out
                    ? "bg-destructive/10 text-destructive"
                    : low
                      ? "bg-warning/10 text-warning"
                      : "bg-success/10 text-success"
                )}
              >
                {out ? "Out of stock" : `${i.stock} in stock`}
              </span>
              {out || low ? (
                <button
                  type="button"
                  onClick={() => onRestock?.(i.id)}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Restock
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  )
);
InventoryStockRow.displayName = "InventoryStockRow";

export { InventoryStockRow };
