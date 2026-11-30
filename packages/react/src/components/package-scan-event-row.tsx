"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PackageScanEventRowProps extends Base {
  /** What happened, for example "Arrived at sorting facility". */
  event: string;
  /** Place text. */
  place?: string;
  /** Time text. */
  time: string;
  /** True for the newest scan. */
  latest?: boolean;
}

/** Package tracking scan event row. Says Latest on the newest scan. */
export const PackageScanEventRow = React.forwardRef<HTMLDivElement, PackageScanEventRowProps>(({ event, place, time, latest, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? event}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[place, time].filter(Boolean).join(" · ")}</p>
      </div>
      {latest && <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-primary/10">Latest</span>}
    </div>
  );
});
PackageScanEventRow.displayName = "PackageScanEventRow";
