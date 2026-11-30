"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RailCallingPointsRowProps extends Base {
  stops: { station: string; time: string }[];
}

/** Calling points with times. */
export const RailCallingPointsRow = React.forwardRef<HTMLDivElement, RailCallingPointsRowProps>(({ stops, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Calling at"} · {stops.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {stops.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.station}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{it.time}</span></li>)}
      </ul>
    </div>
  );
});
RailCallingPointsRow.displayName = "RailCallingPointsRow";
