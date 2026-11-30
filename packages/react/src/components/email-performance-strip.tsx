"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface EmailPerformanceStripProps extends Omit<LoaderBaseProps, "children"> {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  unsubscribed?: number;
}

/** Strip of rates for one send: delivery, open, click and unsubscribe, each from the right base. */
export const EmailPerformanceStrip = React.forwardRef<HTMLDivElement, EmailPerformanceStripProps>(({ sent, delivered, opened, clicked, unsubscribed = 0, className, label = "Email performance", ...props }, ref) => {
  const pct = (a: number, b: number) => (b > 0 ? `${((a / b) * 100).toFixed(1)}%` : "0%");
  const cells = [["Delivered", pct(delivered, sent)], ["Opened", pct(opened, delivered)], ["Clicked", pct(clicked, delivered)], ["Unsubscribed", pct(unsubscribed, delivered)]];
  return (
    <dl ref={ref as React.Ref<HTMLDListElement>} aria-label={label} className={cn("m-0 box-border grid w-full max-w-md grid-cols-4 divide-x divide-border overflow-hidden rounded-xl border border-border bg-card", className)} {...(props as React.HTMLAttributes<HTMLDListElement>)}>
      {cells.map(([k, v]) => (
        <div key={k} className="grid gap-0.5 px-3 py-2.5">
          <dt className="truncate text-[11px] text-muted-foreground">{k}</dt>
          <dd className="m-0 text-sm font-semibold tabular-nums text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  );
});
EmailPerformanceStrip.displayName = "EmailPerformanceStrip";
