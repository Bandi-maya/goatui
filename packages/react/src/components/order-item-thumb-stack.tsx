"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface OrderThumb { id: string; src: string; name: string }
export interface OrderItemThumbStackProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  items: OrderThumb[];
  /** Thumbnails shown before the +N tile. Default 4. */
  max?: number;
  /** Tile size in px. Default 40. */
  size?: number;
}

/** Overlapping order item thumbnails with a +N tile for the rest. */
export const OrderItemThumbStack = React.forwardRef<HTMLDivElement, OrderItemThumbStackProps>(({ items, max = 4, size = 40, className, label, style, ...props }, ref) => {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const tile = "box-border -ml-2 first:ml-0 rounded-lg border-2 border-background bg-muted object-cover";
  return (
    <div ref={ref} role="img" aria-label={label ?? `${items.length} ${items.length === 1 ? "item" : "items"}: ${items.map((i) => i.name).join(", ")}`} className={cn("flex items-center", className)} style={style} {...props}>
      {shown.map((i) => <img key={i.id} src={i.src} alt="" className={tile} style={{ width: size, height: size }} />)}
      {rest > 0 && <span aria-hidden className={cn(tile, "flex items-center justify-center text-xs font-semibold text-muted-foreground")} style={{ width: size, height: size }}>+{rest}</span>}
    </div>
  );
});
OrderItemThumbStack.displayName = "OrderItemThumbStack";
