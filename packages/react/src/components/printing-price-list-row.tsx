"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintPrice {
  item: string;
  price: string;
}

/** Print, copy and scan prices at the desk. */
export interface PrintingPriceListRowProps extends React.HTMLAttributes<HTMLDivElement> {
  prices?: PrintPrice[];
  payNote?: string;
}

const DEFAULT_PRICES: PrintPrice[] = [
  { item: "Black and white A4", price: "10p" },
  { item: "Colour A4", price: "40p" },
  { item: "Scanning to email or USB", price: "Free" },
];

export const PrintingPriceListRow = React.forwardRef<HTMLDivElement, PrintingPriceListRowProps>(
  function PrintingPriceListRow(
    {
      className,
      prices = DEFAULT_PRICES,
      payNote = "Pay at the welcome desk, card or coins.",
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Printing and copying</p>
          <button
            type="button"
            aria-expanded={shown}
            onClick={() => setShown((v) => !v)}
            className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
          >
            {shown ? "Hide prices" : "See prices"}
          </button>
        </div>
        {shown && (
          <dl className="mt-2 space-y-1">
            {prices.map((price) => (
              <div key={price.item} className="flex items-center justify-between rounded-md bg-muted px-3 py-1.5 text-xs">
                <dt className="text-foreground">{price.item}</dt>
                <dd className="tabular-nums font-medium text-foreground">{price.price}</dd>
              </div>
            ))}
          </dl>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown ? payNote : "The printer sits beside the welcome desk on the ground floor."}
        </p>
      </div>
    );
  }
);

export default PrintingPriceListRow;
