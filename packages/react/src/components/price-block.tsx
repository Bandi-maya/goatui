"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PriceBlockProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  price: number;
  /** Original price. Discount and savings show only when above price. */
  listPrice?: number;
  currency?: string;
  locale?: string;
  /** Small note such as "Inclusive of all taxes". */
  note?: string;
}

/** Price with struck list price, percent off and a savings line. */
export const PriceBlock = React.forwardRef<HTMLDivElement, PriceBlockProps>(({ price, listPrice, currency = "USD", locale = "en-US", note, className, label, ...props }, ref) => {
  const fmt = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const off = listPrice && listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0;
  return (
    <div ref={ref} aria-label={label} className={cn("box-border grid w-full max-w-sm gap-0.5", className)} {...props}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums text-foreground">{fmt(price)}</span>
        {off > 0 && listPrice && <><s className="text-sm tabular-nums text-muted-foreground"><span className="sr-only">Original price </span>{fmt(listPrice)}</s><span className="rounded-md bg-success/15 px-1.5 py-0.5 text-xs font-semibold text-success">{off}% off</span></>}
      </div>
      {off > 0 && listPrice && <span className="text-xs font-medium text-success">You save {fmt(listPrice - price)}</span>}
      {note && <span className="text-[11px] text-muted-foreground">{note}</span>}
    </div>
  );
});
PriceBlock.displayName = "PriceBlock";
