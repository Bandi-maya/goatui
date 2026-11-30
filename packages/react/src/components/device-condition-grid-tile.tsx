"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeviceCondition { area: string; state: string }
export interface DeviceConditionGridTileProps extends Base {
  items: DeviceCondition[];
}

/** Device condition at drop-off as a grid of area and state pairs. States are written, for example "Cracked" or "Fine". */
export const DeviceConditionGridTile = React.forwardRef<HTMLDivElement, DeviceConditionGridTileProps>(({ items, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Condition at drop-off"}</p>
    <dl className="m-0 mt-2 flex flex-wrap gap-2">
      {items.map((it) => (
        <div key={it.area} className="box-border min-w-[7rem] flex-1 rounded-lg bg-muted px-2.5 py-1.5">
          <dt className="text-xs text-muted-foreground">{it.area}</dt>
          <dd className="m-0 break-words text-sm font-semibold text-foreground">{it.state}</dd>
        </div>
      ))}
    </dl>
  </div>
));
DeviceConditionGridTile.displayName = "DeviceConditionGridTile";
