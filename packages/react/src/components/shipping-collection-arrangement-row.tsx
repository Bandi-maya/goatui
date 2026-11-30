"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShippingCollectionArrangementRowProps extends Base {
  lot: string;
  method: "collect" | "ship";
  /** Detail text, for example "Saturday 10 am to 4 pm" or "Insured courier". */
  detail: string;
  /** True once the arrangement is confirmed. */
  confirmed: boolean;
}

/** Shipping or collection arrangement row. Says Collect or Ship, and Confirmed or Awaiting details. */
export const ShippingCollectionArrangementRow = React.forwardRef<HTMLDivElement, ShippingCollectionArrangementRowProps>(({ lot, method, detail, confirmed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{method === "collect" ? "Collect" : "Ship"} · {detail}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", confirmed ? "bg-success/15" : "bg-warning/20")}>{confirmed ? "Confirmed" : "Awaiting details"}</span>
    </div>
  );
});
ShippingCollectionArrangementRow.displayName = "ShippingCollectionArrangementRow";
