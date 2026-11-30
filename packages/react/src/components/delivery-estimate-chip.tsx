"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeliveryEstimateChipProps extends Base {
  /** Estimate text, for example "Tue, Mar 4 to Thu, Mar 6". */
  estimate: string;
  /** True when the carrier says it is late. */
  late?: boolean;
}

/** Delivery estimate chip. Says Arrives or Running late. */
export const DeliveryEstimateChip = React.forwardRef<HTMLSpanElement, DeliveryEstimateChipProps>(({ estimate, late, className, label, ...props }, ref) => {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums text-foreground", late ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? (late ? `Running late, now ${estimate}` : `Arrives ${estimate}`)}</span>
  );
});
DeliveryEstimateChip.displayName = "DeliveryEstimateChip";
