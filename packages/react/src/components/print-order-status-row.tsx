"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintStatus = "processing" | "printing" | "shipped" | "delivered";

export interface PrintOrderStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  quantity?: number;
  status?: PrintStatus;
}

const TONE: Record<PrintStatus, string> = {
  processing: "border-border bg-muted text-muted-foreground",
  printing: "border-warning/40 bg-warning/10 text-warning",
  shipped: "border-primary/40 bg-primary/10 text-primary",
  delivered: "border-success/40 bg-success/10 text-success",
};

/** Print order status row: a print item with quantity and its production or shipping state. */
export const PrintOrderStatusRow = React.forwardRef<HTMLDivElement, PrintOrderStatusRowProps>(function PrintOrderStatusRow(
  { className, item = "Fine art print, 12 x 18 in, matte", quantity = 2, status = "printing", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">Qty {quantity}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[status])}>{status}</span>
    </div>
  );
});
