"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BottleBagInventoryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  name: string;
  detail?: string;
  kind?: "bottle" | "bag";
  quantity: number;
  /** Show Low stock at or under this count. Default 1. */
  lowAt?: number;
  onQuantityChange?: (quantity: number) => void;
  src?: string;
}

/** Inventory row with a quantity stepper and a low stock note in text. */
export const BottleBagInventoryRow = React.forwardRef<HTMLDivElement, BottleBagInventoryRowProps>(({ name, detail, kind = "bottle", quantity, lowAt = 1, onQuantityChange, src, className, label, ...props }, ref) => {
  const unit = kind === "bag" ? "bag" : "bottle";
  const low = quantity <= lowAt;
  const btn = "box-border grid h-8 w-8 appearance-none place-items-center rounded-full border border-border bg-transparent p-0 text-base text-foreground transition-transform active:scale-95 disabled:opacity-40 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">{src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="text-xs font-semibold text-muted-foreground">{kind === "bag" ? "Bag" : "Btl"}</span>}</div>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{name}</p>{detail && <p className="m-0 truncate text-xs text-muted-foreground">{detail}</p>}<p className={cn("m-0 text-xs", low ? "font-medium text-warning" : "text-muted-foreground")}>{quantity === 0 ? "Out of stock" : low ? "Low stock" : "In stock"}</p></div>
      <div role="group" aria-label={label ?? `${name} quantity`} className="flex items-center gap-1.5">
        <button type="button" aria-label={`Remove one ${unit}`} disabled={!onQuantityChange || quantity <= 0} onClick={() => onQuantityChange?.(quantity - 1)} className={btn}>{"\u2212"}</button>
        <span className="min-w-6 text-center text-sm font-semibold tabular-nums text-foreground" aria-live="polite">{quantity}</span>
        <button type="button" aria-label={`Add one ${unit}`} disabled={!onQuantityChange} onClick={() => onQuantityChange?.(quantity + 1)} className={btn}>+</button>
      </div>
    </div>
  );
});
BottleBagInventoryRow.displayName = "BottleBagInventoryRow";
