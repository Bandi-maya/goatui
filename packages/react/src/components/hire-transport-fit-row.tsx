"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HireTransportFitRowProps extends Base {
  item: string;
  /** What it fits in, for example "Fits in a hatchback". */
  fit: string;
  /** True when it needs a trailer or van. */
  needsTrailer?: boolean;
}

/** Hire transport fit row. Says Trailer or van needed, or Fits in a car. */
export const HireTransportFitRow = React.forwardRef<HTMLDivElement, HireTransportFitRowProps>(({ item, fit, needsTrailer, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{fit}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", needsTrailer ? "bg-warning/20" : "bg-success/15")}>{needsTrailer ? "Trailer or van needed" : "Fits in a car"}</span>
    </div>
  );
});
HireTransportFitRow.displayName = "HireTransportFitRow";
