"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartStockRowProps extends Base {
  part: string;
  /** Units on the shelf. */
  stock: number;
  /** When it is back in, for example "Mar 8". Shown when stock is zero. */
  backOn?: string;
}

/** Repair part availability. Says In stock or Out of stock with the return date. */
export const PartStockRow = React.forwardRef<HTMLDivElement, PartStockRowProps>(({ part, stock, backOn, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? part}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{stock > 0 ? `${stock} on the shelf` : backOn ? `Back ${backOn}` : "No date yet"}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", stock > 0 ? "bg-success/15" : "bg-warning/20")}>{stock > 0 ? "In stock" : "Out of stock"}</span>
  </div>
));
PartStockRow.displayName = "PartStockRow";
