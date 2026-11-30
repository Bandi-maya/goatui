"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AlbumTrackRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Track number on the album. */
  number: number;
  track: string;
  length: string;
  /** Play count text, for example 1.2M. */
  plays?: string;
  playing?: boolean;
}

/** An album track row as one button. A track number that turns into a bars mark while playing, the title, play count and length. The playing row is bold and has aria-current. */
const AlbumTrackRow = React.forwardRef<HTMLButtonElement, AlbumTrackRowProps>(({ number, track, length, plays, playing, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} aria-current={playing ? "true" : undefined} className={cn("flex min-h-12 w-full max-w-md items-center gap-3 rounded-md border-b border-border px-1 py-2 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
    <span className="flex w-6 shrink-0 items-end justify-center text-sm tabular-nums text-muted-foreground">{playing ? <span aria-hidden className="flex items-end gap-0.5">{[10, 15, 7].map((h, i) => <span key={i} className="w-1 rounded-sm bg-foreground" style={{ height: h }} />)}</span> : number}</span>
    <span className={cn("min-w-0 flex-1 truncate text-sm text-foreground", playing && "font-bold")}>{track}{playing && <span className="sr-only"> (playing)</span>}</span>
    {plays && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{plays}</span>}
    <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{length}</span>
  </button>
));
AlbumTrackRow.displayName = "AlbumTrackRow";

export { AlbumTrackRow };
