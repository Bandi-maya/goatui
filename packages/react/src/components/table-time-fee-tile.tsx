"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TableTimeFeeTileProps extends Base {
  /** Rate text, for example "$3 per hour". */
  rate: string;
  /** Hours at the table so far, as text. */
  hours: string;
  /** Total text worked out by the app, for example "$9.00". */
  total: string;
}

/** Table time fee tile. The app works out the total. */
export const TableTimeFeeTile = React.forwardRef<HTMLDivElement, TableTimeFeeTileProps>(({ rate, hours, total, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Table time"}</p>
    <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{total}</p>
    <p className="m-0 text-xs tabular-nums text-muted-foreground">{hours} at {rate}</p>
  </div>
));
TableTimeFeeTile.displayName = "TableTimeFeeTile";
