"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArtistFollowTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  artist: string;
  /** Monthly listeners as a number. */
  listeners: number;
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
}

const fmt = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K` : String(n));

/** An artist tile. An initial in a square, the name, monthly listeners as 2.4M, and a Follow button that turns to Following with a tick and a pressed state. */
const ArtistFollowTile = React.forwardRef<HTMLDivElement, ArtistFollowTileProps>(({ artist, listeners, following, defaultFollowing = false, onFollowingChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultFollowing), on = following ?? inner;
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-2xl font-semibold text-foreground">{artist.slice(0, 1)}</span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{artist}</p><p className="text-xs text-muted-foreground"><span className="tabular-nums">{fmt(listeners)}</span> monthly listeners</p></div>
      <button type="button" aria-pressed={on} onClick={() => { setInner(!on); onFollowingChange?.(!on); }} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>{on ? "Following" : "Follow"}</button>
    </div>
  );
});
ArtistFollowTile.displayName = "ArtistFollowTile";

export { ArtistFollowTile };
