"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FertilizerLogRowProps extends Base {
  product: string;
  /** Date text passed in. */
  date: string;
  /** Amount text, for example "5 ml per liter". */
  amount: string;
  plant?: string;
  onRemove?: () => void;
}

/** One fertilizer log entry with product, amount, date and plant. */
export const FertilizerLogRow = React.forwardRef<HTMLDivElement, FertilizerLogRowProps>(({ product, date, amount, plant, onRemove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? product}</p><p className="m-0 truncate text-xs text-muted-foreground">{plant ? `${plant} \u00b7 ` : ""}{amount}</p></div>
    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>
    {onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${product} entry`} className="grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00d7"}</button>}
  </div>
));
FertilizerLogRow.displayName = "FertilizerLogRow";
