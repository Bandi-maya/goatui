"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WinningLotInvoiceRowProps extends Base {
  lot: string;
  /** Invoice total text. */
  total: string;
  /** Due date text. */
  dueOn?: string;
  paid: boolean;
  onPay?: () => void;
}

/** Winning lot invoice row. Says Paid or shows a Pay button. */
export const WinningLotInvoiceRow = React.forwardRef<HTMLDivElement, WinningLotInvoiceRowProps>(({ lot, total, dueOn, paid, onPay, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{total}{dueOn && !paid ? ` · due ${dueOn}` : ""}</p>
      </div>
      {paid ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Paid</span> : <button type="button" onClick={onPay} aria-label={`Pay invoice for ${lot}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Pay</button>}
    </div>
  );
});
WinningLotInvoiceRow.displayName = "WinningLotInvoiceRow";
