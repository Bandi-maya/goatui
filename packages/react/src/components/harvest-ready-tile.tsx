"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HarvestReadyTileProps extends Base {
  crop: string;
  /** Amount ready, text passed in, for example "About 6 fruits". */
  amount?: string;
  /** Where, for example "Bed 2". */
  where?: string;
  onHarvest?: () => void;
}

/** Tile for a crop that is ready to pick, with a harvest action. */
export const HarvestReadyTile = React.forwardRef<HTMLDivElement, HarvestReadyTileProps>(({ crop, amount, where, onHarvest, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-success">Ready to harvest</p>
    <p className="m-0 mt-1 text-base font-bold text-foreground">{label ?? crop}</p>
    {(amount || where) && <p className="m-0 text-xs text-muted-foreground">{amount}{amount && where && " \u00b7 "}{where}</p>}
    {onHarvest && <button type="button" onClick={onHarvest} aria-label={`Harvest ${crop}`} className="mt-2 h-8 appearance-none rounded-full border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Harvest</button>}
  </div>
));
HarvestReadyTile.displayName = "HarvestReadyTile";
