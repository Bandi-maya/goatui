"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface OrderNumberCopyRowProps extends Base {
  orderNumber: string;
  /** True right after copying. */
  copied?: boolean;
  onCopy?: () => void;
}

/** Order number row with a copy button. Says Copied after copying. */
export const OrderNumberCopyRow = React.forwardRef<HTMLDivElement, OrderNumberCopyRowProps>(({ orderNumber, copied, onCopy, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Order number"}</p>
        <p className="m-0 break-all text-sm font-semibold tabular-nums text-foreground">{orderNumber}</p>
      </div>
      {onCopy && <button type="button" onClick={onCopy} aria-label={`Copy order number ${orderNumber}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{copied ? "Copied" : "Copy"}</button>}
    </div>
  );
});
OrderNumberCopyRow.displayName = "OrderNumberCopyRow";
