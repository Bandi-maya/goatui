"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairBeforeAfterTileProps extends Base {
  title: string;
  beforeSrc?: string;
  afterSrc?: string;
}

/** Repair before and after tile. Each photo has a written caption. */
export const RepairBeforeAfterTile = React.forwardRef<HTMLDivElement, RepairBeforeAfterTileProps>(({ title, beforeSrc, afterSrc, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-2", className)} {...props}>
    <div className="grid grid-cols-2 gap-2">
      {([["Before", beforeSrc], ["After", afterSrc]] as const).map(([cap, src]) => (
        <figure key={cap} className="m-0">
          <div className="grid aspect-square w-full place-items-center overflow-hidden rounded-md bg-muted">{src ? <img src={src} alt={`${title}, ${cap.toLowerCase()}`} className="h-full w-full object-cover" /> : <p className="m-0 text-xs text-muted-foreground">No photo</p>}</div>
          <figcaption className="mt-1 text-xs font-semibold text-foreground">{cap}</figcaption>
        </figure>
      ))}
    </div>
    <p className="m-0 mt-2 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
  </div>
));
RepairBeforeAfterTile.displayName = "RepairBeforeAfterTile";
