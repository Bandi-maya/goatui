"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DonorTierBadgeRowProps extends Base {
  donor: string;
  /** Tier name, for example "Champion". */
  tier: string;
  /** Lifetime giving text, for example "$1,200 given". */
  total?: string;
}

/** Donor tier row. The tier name is written in the badge. */
export const DonorTierBadgeRow = React.forwardRef<HTMLDivElement, DonorTierBadgeRowProps>(({ donor, tier, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? donor}</p>
        {total && <p className="m-0 text-xs tabular-nums text-muted-foreground">{total}</p>}
      </div>
      <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">{tier}</span>
    </div>
  );
});
DonorTierBadgeRow.displayName = "DonorTierBadgeRow";
