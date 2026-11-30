"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PickupCodeTileProps extends Base {
  /** Code characters, for example "4829". */
  code: string;
}

/** Pickup code tile. The characters are spaced out so they are easy to read aloud. */
export const PickupCodeTile = React.forwardRef<HTMLDivElement, PickupCodeTileProps>(({ code, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3 text-center", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Pickup code"}</p>
    <p className="m-0 mt-1 break-all text-3xl font-bold tabular-nums tracking-[0.3em] text-foreground" aria-label={`Pickup code ${code.split("").join(" ")}`}>{code}</p>
    <p className="m-0 mt-1 text-xs text-muted-foreground">Show this at the counter</p>
  </div>
));
PickupCodeTile.displayName = "PickupCodeTile";
