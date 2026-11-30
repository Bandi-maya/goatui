"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TankVolumeTileProps extends Base {
  /** Water volume number. The app works it out. */
  volume: number;
  /** Unit text, default "L". */
  unit?: string;
  /** Size text, for example "60 x 30 x 36 cm". */
  dimensions?: string;
}

/** Tank size and volume tile. */
export const TankVolumeTile = React.forwardRef<HTMLDivElement, TankVolumeTileProps>(({ volume, unit = "L", dimensions, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Tank volume"}</p>
    <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{volume} {unit}</p>
    {dimensions && <p className="m-0 text-xs tabular-nums text-muted-foreground">{dimensions}</p>}
  </div>
));
TankVolumeTile.displayName = "TankVolumeTile";
