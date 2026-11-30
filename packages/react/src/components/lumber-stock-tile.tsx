"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LumberStockTileProps extends Base {
  /** Species and grade, for example "Pine, S4S". */
  species: string;
  /** Nominal size, for example "2 x 4". */
  size: string;
  pieces: number;
  /** Piece count at or below which stock is Low. Default 2. */
  lowAt?: number;
  /** Piece length text, for example "8 ft". */
  length?: string;
}

/** Lumber stock tile. Says Out, Low or In stock in words. */
export const LumberStockTile = React.forwardRef<HTMLDivElement, LumberStockTileProps>(({ species, size, pieces, lowAt = 2, length, className, label, ...props }, ref) => {
  const state = pieces <= 0 ? "Out of stock" : pieces <= lowAt ? "Low stock" : "In stock";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[13rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? species}</p>
      <p className="m-0 mt-1 text-lg font-bold tabular-nums text-foreground">{size}{length ? ` x ${length}` : ""}</p>
      <p className="m-0 mt-1 text-sm tabular-nums text-foreground">{pieces} {pieces === 1 ? "piece" : "pieces"}</p>
      <p className={cn("m-0 text-xs font-semibold", pieces <= lowAt ? "text-destructive" : "text-muted-foreground")}>{state}</p>
    </div>
  );
});
LumberStockTile.displayName = "LumberStockTile";
