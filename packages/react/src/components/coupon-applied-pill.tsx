"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CouponAppliedPillProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  code: string;
  /** Savings text such as "-$10.00". */
  savings?: string;
  onRemove: () => void;
}

/** Pill showing an applied coupon code, its savings and a remove button. */
export const CouponAppliedPill = React.forwardRef<HTMLDivElement, CouponAppliedPillProps>(({ code, savings, onRemove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border inline-flex h-8 items-center gap-2 rounded-full border border-success/40 bg-success/10 pl-3 pr-1 text-xs", className)} {...props}>
    <span className="font-mono font-semibold uppercase text-foreground">{code}</span>
    <span className="text-success">{label ?? "applied"}</span>
    {savings && <span className="font-semibold tabular-nums text-success">{savings}</span>}
    <button type="button" onClick={onRemove} aria-label={`Remove coupon ${code}`} className="flex h-6 w-6 appearance-none items-center justify-center rounded-full border-0 bg-transparent p-0 text-sm leading-none text-muted-foreground hover:bg-muted hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">&times;</button>
  </div>
));
CouponAppliedPill.displayName = "CouponAppliedPill";
