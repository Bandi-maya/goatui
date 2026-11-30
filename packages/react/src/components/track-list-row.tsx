"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrackListRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  track: string;
  artist: string;
  /** Length text, for example 3:42. */
  length: string;
  explicit?: boolean;
  /** Download state. A number is percent while downloading. */
  download?: "none" | "done" | number;
  playing?: boolean;
}

/** A track row as one button. The title and artist, an E chip when explicit, a download chip (Downloaded, or 40% while downloading), the length, and a Playing mark with bars on the current track. */
const TrackListRow = React.forwardRef<HTMLButtonElement, TrackListRowProps>(({ track, artist, length, explicit, download = "none", playing, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} aria-current={playing ? "true" : undefined} className={cn("flex min-h-14 w-full max-w-md items-center gap-3 rounded-md border-b border-border px-1 py-2 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", playing && "bg-muted", className)} {...props}>
    <span aria-hidden className="flex h-5 w-5 shrink-0 items-end justify-center gap-0.5">{playing ? [10, 16, 7].map((h, i) => <span key={i} className="w-1 rounded-sm bg-foreground" style={{ height: h }} />) : null}</span>
    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-foreground">{track}</span><span className="flex items-center gap-1.5 text-xs text-muted-foreground">{explicit && <span aria-label="Explicit" className="rounded-sm border-2 border-foreground px-1 text-[10px] font-semibold text-foreground">E</span>}{download === "done" && <span className="rounded-md border border-foreground px-1 text-[10px] font-semibold text-foreground">Downloaded</span>}{typeof download === "number" && <span className="rounded-md border border-dashed border-foreground px-1 text-[10px] font-semibold text-foreground">{download}%</span>}<span className="truncate">{artist}</span></span></span>
    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{playing ? "Playing " : ""}{length}</span>
  </button>
));
TrackListRow.displayName = "TrackListRow";

export { TrackListRow };
