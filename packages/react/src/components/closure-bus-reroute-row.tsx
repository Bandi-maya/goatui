"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClosureBusRerouteRowProps extends Base {
  routes: { service: string; via: string }[];
}

/** Bus reroute list. Each service with the road it runs via. */
export const ClosureBusRerouteRow = React.forwardRef<HTMLDivElement, ClosureBusRerouteRowProps>(({ routes, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Bus reroutes"} · {routes.length}</p>
      <ul className="m-0 mt-1 list-none p-0">
        {routes.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="shrink-0 text-sm font-semibold text-foreground">{it.service}</span><span className="w-0 min-w-0 flex-1 break-words text-sm text-muted-foreground">via {it.via}</span></li>)}
      </ul>
    </div>
  );
});
ClosureBusRerouteRow.displayName = "ClosureBusRerouteRow";
