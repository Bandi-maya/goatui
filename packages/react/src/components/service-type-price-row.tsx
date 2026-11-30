"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ServiceTypePriceRowProps extends Base {
  /** Service name, for example "Full service". */
  service: string;
  /** Price text, for example "$189". */
  price: string;
  /** Short note, for example "Oil and filters included". */
  detail?: string;
}

/** Service type and price row. */
export const ServiceTypePriceRow = React.forwardRef<HTMLDivElement, ServiceTypePriceRowProps>(({ service, price, detail, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? service}</p>
        {detail && <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>}
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{price}</span>
    </div>
  );
});
ServiceTypePriceRow.displayName = "ServiceTypePriceRow";
