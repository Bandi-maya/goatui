"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkMusicRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Playlist tracks in order. */
  tracks: IcerinkTrack[];
  /** Index of the track playing, or a number past the end when all have played. */
  current: number;
}

export interface IcerinkTrack {
  id: string;
  /** Track as written. */
  label: string;
}

/** A session playlist row. A numbered line for each track, played tracks ticked, the track playing solid with the word now, and the rest dashed, and a line in words (Music track 2 of 4, now Waltz, or Music all 4 played). Tracks are props from the desk, nothing is advised. */
const IcerinkMusicRow = React.forwardRef<HTMLDivElement, IcerinkMusicRowProps>(({ tracks, current, className, ...props }, ref) => {
  const played = tracks.length > 0 && current >= tracks.length;
  const now = tracks[Math.max(0, current)];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1">{tracks.map((t, i) => (<li key={t.id} className={cn("flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold", i === current ? "bg-foreground text-card" : i < current ? "text-foreground" : "border-dashed text-foreground")}><span className="w-4 tabular-nums">{i + 1}</span><span className="flex-1">{t.label}</span><span className="inline-flex items-center gap-1">{i < current ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{i === current ? "now" : ""}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tracks.length === 0 ? "Music no tracks" : played ? `Music all ${tracks.length} played` : `Music track ${current + 1} of ${tracks.length}, now ${now.label}`}</p>
    </div>
  );
});
IcerinkMusicRow.displayName = "IcerinkMusicRow";

export { IcerinkMusicRow };
