"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WifiAppliancesRowProps extends Base {
  /** Wifi network name. */
  network: string;
  /** Appliance names. */
  appliances: string[];
}

/** Wifi and appliances row. */
export const WifiAppliancesRow = React.forwardRef<HTMLDivElement, WifiAppliancesRowProps>(({ network, appliances, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Wifi network"}</p>
      <p className="m-0 break-words font-mono text-sm font-semibold text-foreground">{network}</p>
      <p className="m-0 mt-1 text-xs text-muted-foreground">Appliances</p>
      <p className="m-0 break-words text-sm text-foreground">{appliances.join(", ")}</p>
    </div>
  );
});
WifiAppliancesRow.displayName = "WifiAppliancesRow";
