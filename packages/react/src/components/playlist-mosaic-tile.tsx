"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlaylistMosaicTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  name: string;
  /** Number of tracks. */
  tracks: number;
  owner?: string;
  /** Four cover letters, one per cell. Drawn as patterned squares, no images. */
  covers?: readonly [string, string, string, string];
}

const PAT = ["bg-foreground text-background", "border-2 border-foreground text-foreground", "bg-muted text-foreground", "border-2 border-dashed border-foreground text-foreground"];

/** A playlist tile. A 2 by 2 mosaic of cover squares, each with a letter and a different pattern (solid, outlined, soft, dashed) so the cells differ without colour, then the name, the track count and the owner. */
const PlaylistMosaicTile = React.forwardRef<HTMLButtonElement, PlaylistMosaicTileProps>(({ name, tracks, owner, covers = ["A", "B", "C", "D"], className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} className={cn("w-40 rounded-md border border-border bg-card p-2 text-left hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
    <span aria-hidden className="grid aspect-square w-full grid-cols-2 gap-1">{covers.map((c, i) => <span key={i} className={cn("flex items-center justify-center rounded-sm text-2xl font-semibold", PAT[i])}>{c}</span>)}</span>
    <span className="mt-2 block truncate text-sm font-semibold text-foreground">{name}</span>
    <span className="block truncate text-xs text-muted-foreground">{tracks} {tracks === 1 ? "track" : "tracks"}{owner ? `, ${owner}` : ""}</span>
  </button>
));
PlaylistMosaicTile.displayName = "PlaylistMosaicTile";

export { PlaylistMosaicTile };
