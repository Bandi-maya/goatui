"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PaymentMethodExpiryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  /** ISO date for today. Passed by the app so the row stays pure. */
  today: string;
  isDefault?: boolean;
  onUpdate?: () => void;
}

/** Saved card row. Warns when the card is expired or expires within 60 days of today. */
export const PaymentMethodExpiryRow = React.forwardRef<HTMLDivElement, PaymentMethodExpiryRowProps>(({ brand, last4, expMonth, expYear, today, isDefault, onUpdate, className, label, ...props }, ref) => {
  const t = new Date(today);
  const end = new Date(expYear, expMonth, 0, 23, 59, 59);
  const ms = end.getTime() - t.getTime();
  const valid = !Number.isNaN(ms);
  const expired = valid && ms < 0;
  const soon = valid && !expired && ms < 60 * 86400000;
  const mm = String(expMonth).padStart(2, "0");
  return (
    <div ref={ref} aria-label={label} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 rounded-xl border bg-card p-3", expired ? "border-destructive/60" : soon ? "border-warning/60" : "border-border", className)} {...props}>
      <div className="grid min-w-0">
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">{brand} ending {last4}{isDefault && <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">Default</span>}</span>
        <span className="text-xs tabular-nums text-muted-foreground">Expires {mm}/{String(expYear).slice(-2)}</span>
        {(expired || soon) && <span role="status" className={cn("text-xs font-medium", expired ? "text-destructive" : "text-warning")}>{expired ? "This card has expired. Update it to keep your plan." : "Expires soon. Update it to avoid a failed payment."}</span>}
      </div>
      {onUpdate && <button type="button" onClick={onUpdate} className="h-8 shrink-0 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Update</button>}
    </div>
  );
});
PaymentMethodExpiryRow.displayName = "PaymentMethodExpiryRow";
