"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WishlistGameRowProps extends Base {
  game: string;
  /** How many players want it. */
  wantedBy: number;
  onAdd?: () => void;
}

/** Wishlist row. Says how many players want the game. */
export const WishlistGameRow = React.forwardRef<HTMLDivElement, WishlistGameRowProps>(({ game, wantedBy, onAdd, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? game}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">Wanted by {wantedBy} {wantedBy === 1 ? "player" : "players"}</p>
    </div>
    {onAdd && <button type="button" onClick={onAdd} aria-label={`Add ${game} to the shelf`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add to shelf</button>}
  </div>
));
WishlistGameRow.displayName = "WishlistGameRow";
