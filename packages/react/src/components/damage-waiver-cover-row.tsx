"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DamageWaiverCoverRowProps extends Base {
  included: boolean;
  /** Excess text, for example "$75 excess". */
  excess?: string;
}

/** Damage waiver cover row. Says Included or Not included with the excess. */
export const DamageWaiverCoverRow = React.forwardRef<HTMLDivElement, DamageWaiverCoverRowProps>(({ included, excess, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-foreground">{label ?? "Damage waiver"}</p>
        {excess && <p className="m-0 text-xs tabular-nums text-muted-foreground">{excess}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", included ? "bg-success/15" : "bg-muted")}>{included ? "Included" : "Not included"}</span>
    </div>
  );
});
DamageWaiverCoverRow.displayName = "DamageWaiverCoverRow";
