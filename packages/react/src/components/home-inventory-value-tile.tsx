"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HomeInventoryValueTileProps extends Base {
  /** Total value text worked out by the app, for example "$48,200". */
  total: string;
  /** Number of items listed. */
  items: number;
  /** Last update text. */
  updated?: string;
}

/** Home inventory value tile. The app works out the total. */
export const HomeInventoryValueTile = React.forwardRef<HTMLDivElement, HomeInventoryValueTileProps>(({ total, items, updated, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Home inventory"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{total}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{items} {items === 1 ? "item" : "items"}{updated ? ` · ${updated}` : ""}</p>
    </div>
  );
});
HomeInventoryValueTile.displayName = "HomeInventoryValueTile";
