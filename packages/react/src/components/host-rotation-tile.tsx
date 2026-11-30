"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HostRotationTileProps extends Base {
  /** Who hosts next. */
  next: string;
  /** Date text passed in. */
  date?: string;
  /** Who hosted last. */
  last?: string;
  onSwap?: () => void;
}

/** Tile for who hosts the next game night. */
export const HostRotationTile = React.forwardRef<HTMLDivElement, HostRotationTileProps>(({ next, date, last, onSwap, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[16rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Hosting next"}</p>
    <p className="m-0 mt-0.5 text-base font-bold text-foreground">{next}</p>
    {(date || last) && <p className="m-0 text-xs text-muted-foreground">{date}{date && last && " \u00b7 "}{last && `Last: ${last}`}</p>}
    {onSwap && <button type="button" onClick={onSwap} className="mt-2 h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Swap host</button>}
  </div>
));
HostRotationTile.displayName = "HostRotationTile";
