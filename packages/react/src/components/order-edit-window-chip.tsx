"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface OrderEditWindowChipProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** ISO time when changes or cancellation close. */
  closesAt: string;
  /** ISO time for now. The app passes it so the chip stays pure. */
  now: string;
  /** What closes. Default "Cancel or edit". */
  action?: string;
}

/** Chip showing how long an order can still be cancelled or edited. */
export const OrderEditWindowChip = React.forwardRef<HTMLSpanElement, OrderEditWindowChipProps>(({ closesAt, now, action = "Cancel or edit", className, label, ...props }, ref) => {
  const ms = new Date(closesAt).getTime() - new Date(now).getTime();
  const valid = !Number.isNaN(ms);
  const closed = valid && ms <= 0;
  const mins = Math.ceil(Math.max(0, ms) / 60000);
  const text = !valid ? "" : closed ? `${action} closed` : mins >= 1440 ? `${action} for ${Math.floor(mins / 1440)}d ${Math.floor((mins % 1440) / 60)}h` : mins >= 60 ? `${action} for ${Math.floor(mins / 60)}h ${mins % 60}m` : `${action} for ${mins}m`;
  if (!valid) return null;
  const urgent = !closed && mins < 60;
  return <span ref={ref} role="status" aria-label={label} className={cn("box-border inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold tabular-nums", closed ? "bg-muted text-muted-foreground" : urgent ? "bg-warning/15 text-warning" : "bg-muted text-foreground", className)} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{text}</span>;
});
OrderEditWindowChip.displayName = "OrderEditWindowChip";
