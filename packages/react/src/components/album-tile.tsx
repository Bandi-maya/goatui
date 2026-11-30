"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { PlayGlyph } from "./transport-icons";

export interface AlbumTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  artist: string;
  year?: number;
  coverSrc?: string;
  tracks?: number;
  onPlay?: () => void;
  onOpen?: () => void;
}

/** Album cover with title and artist. The cover is a square, falls back to an initial, and a Play button rises in on hover and focus. */
const AlbumTile = React.forwardRef<HTMLDivElement, AlbumTileProps>(({ title, artist, year, coverSrc, tracks, onPlay, onOpen, className, ...props }, ref) => (
  <div ref={ref} className={cn("group w-full max-w-[11rem]", className)} {...props}>
    <div className="relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
      {coverSrc ? <img src={coverSrc} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="flex h-full w-full items-center justify-center text-5xl font-semibold text-muted-foreground">{title[0]}</span>}
      {onPlay && <button type="button" aria-label={`Play ${title}`} onClick={onPlay} className="absolute bottom-2 right-2 flex h-10 w-10 translate-y-2 items-center justify-center rounded-md bg-primary text-primary-foreground opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"><PlayGlyph /></button>}
    </div>
    <button type="button" onClick={onOpen} className="mt-2 block w-full rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="block truncate text-sm font-medium text-foreground">{title}</span><span className="block truncate text-xs text-muted-foreground">{artist}{year ? ` · ${year}` : ""}{tracks ? ` · ${tracks} tracks` : ""}</span></button>
  </div>
));
AlbumTile.displayName = "AlbumTile";

export { AlbumTile };
