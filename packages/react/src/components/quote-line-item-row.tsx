"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type QuoteLineKind = "labour" | "part";

export interface QuoteLineItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  description?: string;
  kind?: QuoteLineKind;
  quantity?: number;
  unitPrice?: number;
}

/** Quote line item row: a labour or part line with quantity and line total. */
export const QuoteLineItemRow = React.forwardRef<HTMLDivElement, QuoteLineItemRowProps>(function QuoteLineItemRow(
  { className, description = "Front brake pads, ceramic set", kind = "part", quantity = 1, unitPrice = 3200, ...props }, ref
) {
  const total = quantity * unitPrice;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{description}</p>
        <p className="text-xs tabular-nums text-muted-foreground"><span className="capitalize">{kind}</span> · {quantity} x {unitPrice.toLocaleString("en-IN")}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{total.toLocaleString("en-IN")}</p>
    </div>
  );
});
