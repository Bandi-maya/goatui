"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CouponUsageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Coupon code, for example SPRING25. */
  code: string;
  /** What it gives, for example 25% off. */
  discount: string;
  /** Times used. */
  used: number;
  /** Most times it can be used. */
  limit: number;
  /** Days until it expires. Zero or less means it has expired. Supplied by the parent. */
  expiresIn: number;
}

/** A coupon code usage row. The code and the discount, a bar of uses against the limit, and a state in words (Active, Used up, Expired, Expires in 3 days) with a solid, dashed or plain frame. */
const CouponUsageRow = React.forwardRef<HTMLDivElement, CouponUsageRowProps>(({ code, discount, used, limit, expiresIn, className, ...props }, ref) => {
  const expired = expiresIn <= 0, gone = used >= limit;
  const word = expired ? "Expired" : gone ? "Used up" : expiresIn <= 7 ? `Expires in ${expiresIn} ${expiresIn === 1 ? "day" : "days"}` : "Active";
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", expired || gone ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 break-all font-mono text-sm font-bold text-foreground">{code}</p>
        <p role="status" className={cn("rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", expired || gone ? "border-dashed border-foreground text-foreground" : expiresIn <= 7 ? "border-foreground bg-foreground text-background" : "border-border bg-muted text-foreground")}>{word}</p>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">{discount}</p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} aria-label={`${code} uses`} className="mt-2 h-2.5 overflow-hidden rounded-md bg-muted"><div className="h-full rounded-md bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 text-xs font-semibold text-foreground">{used} of {limit} used</p>
    </div>
  );
});
CouponUsageRow.displayName = "CouponUsageRow";

export { CouponUsageRow };
