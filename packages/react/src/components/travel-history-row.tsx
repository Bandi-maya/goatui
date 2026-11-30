"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TravelHistoryRowProps extends Base {
  trips: { place: string; dates: string }[];
}

/** Travel history list. */
export const TravelHistoryRow = React.forwardRef<HTMLDivElement, TravelHistoryRowProps>(({ trips, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Travel history"} · {trips.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {trips.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.place}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{it.dates}</span></li>)}
      </ul>
    </div>
  );
});
TravelHistoryRow.displayName = "TravelHistoryRow";
