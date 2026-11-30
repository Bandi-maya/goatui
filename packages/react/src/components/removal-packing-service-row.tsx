"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RemovalPackingServiceRowProps extends Base {
  packing: "none" | "fragile" | "full";
}

/** Packing service row. Says No packing, Fragile only or Full packing. */
export const RemovalPackingServiceRow = React.forwardRef<HTMLDivElement, RemovalPackingServiceRowProps>(({ packing, className, label, ...props }, ref) => {
  const names = { none: "No packing", fragile: "Fragile only", full: "Full packing" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Packing"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{names[packing]}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", packing === "none" ? "bg-muted" : "bg-success/15")}>{packing === "none" ? "Not booked" : "Booked"}</span>
    </div>
  );
});
RemovalPackingServiceRow.displayName = "RemovalPackingServiceRow";
