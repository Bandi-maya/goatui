"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SellerResponseTimeChipProps extends Base {
  /** Typical reply time in hours. */
  hours: number;
}

/** Seller response time chip. Says Usually replies within an hour, in N hours or in N days. */
export const SellerResponseTimeChip = React.forwardRef<HTMLSpanElement, SellerResponseTimeChipProps>(({ hours, className, label, ...props }, ref) => {
  const days = Math.round(hours / 24);
  const text = hours < 1 ? "Usually replies within an hour" : hours < 24 ? `Usually replies in ${Math.round(hours)} ${Math.round(hours) === 1 ? "hour" : "hours"}` : `Usually replies in ${days} ${days === 1 ? "day" : "days"}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full bg-muted px-2 text-xs font-semibold text-foreground", className)} {...props}>{label ?? text}</span>
  );
});
SellerResponseTimeChip.displayName = "SellerResponseTimeChip";
