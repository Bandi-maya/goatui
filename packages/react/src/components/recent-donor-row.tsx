"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecentDonorRowProps extends Base {
  donor: string;
  /** Amount text, for example "$50.00". */
  amount: string;
  /** Time text, for example "2 hours ago". */
  when?: string;
  /** Hides the name and shows Anonymous donor. */
  anonymous?: boolean;
}

/** Recent donor row. Shows Anonymous donor when asked. */
export const RecentDonorRow = React.forwardRef<HTMLDivElement, RecentDonorRowProps>(({ donor, amount, when, anonymous, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? (anonymous ? "Anonymous donor" : donor)}</p>
        {when && <p className="m-0 text-xs text-muted-foreground">{when}</p>}
      </div>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{amount}</span>
    </div>
  );
});
RecentDonorRow.displayName = "RecentDonorRow";
