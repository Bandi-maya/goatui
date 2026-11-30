"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DemoTableTileProps extends Base {
  /** Game being taught. */
  game: string;
  /** Table name or number text. */
  table: string;
  seatsOpen: number;
  seats: number;
  /** Start time text. */
  startsAt?: string;
  onJoin?: () => void;
}

/** Staff-taught demo table. Says how many seats are open, or Full. */
export const DemoTableTile = React.forwardRef<HTMLDivElement, DemoTableTileProps>(({ game, table, seatsOpen, seats, startsAt, onJoin, className, label, ...props }, ref) => {
  const open = Math.max(0, seatsOpen);
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? `Demo table ${table}`}</p>
      <p className="m-0 mt-1 break-words text-sm font-bold text-foreground">{game}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{open > 0 ? `${open} of ${seats} seats open` : "Full"}{startsAt ? ` \u00b7 ${startsAt}` : ""}</p>
      {onJoin && open > 0 && <button type="button" onClick={onJoin} aria-label={`Join demo of ${game}`} className="mt-2 h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Join</button>}
    </div>
  );
});
DemoTableTile.displayName = "DemoTableTile";
