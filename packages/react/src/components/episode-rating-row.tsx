"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type EpisodeVote = "up" | "down" | null;
export interface EpisodeRatingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: EpisodeVote;
  defaultValue?: EpisodeVote;
  /** Votes from other listeners. */
  upCount: number;
  downCount: number;
  onValueChange?: (value: EpisodeVote) => void;
}

/** Rate an episode with thumbs up or down. Pressing the chosen thumb again clears it. The bar shows the share of listeners who liked it, with the number written out. */
const EpisodeRatingRow = React.forwardRef<HTMLDivElement, EpisodeRatingRowProps>(({ value, defaultValue = null, upCount, downCount, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<EpisodeVote>(defaultValue), cur = value === undefined ? inner : value;
  const set = (v: "up" | "down") => { const n = cur === v ? null : v; setInner(n); onValueChange?.(n); };
  const up = upCount + (cur === "up" ? 1 : 0), down = downCount + (cur === "down" ? 1 : 0), total = up + down, pct = total ? Math.round((up / total) * 100) : 0;
  const btn = (v: "up" | "down") => <button key={v} type="button" aria-pressed={cur === v} aria-label={v === "up" ? "Liked it" : "Not for me"} onClick={() => set(v)} className={cn("flex min-h-11 min-w-16 items-center justify-center gap-2 rounded-md border-2 px-3 text-sm tabular-nums active:scale-[0.94]", cur === v ? "border-foreground bg-foreground text-background" : "border-border text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className={cn("h-5 w-5", v === "down" && "rotate-180")} fill={cur === v ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M3 9h3v8H3zM6 9l3-6c1.5 0 2 1 2 2v3h5c1 0 1.7.9 1.5 1.8l-1 5c-.2.7-.8 1.2-1.5 1.2H6" /></svg>{v === "up" ? up : down}</button>;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2"><p className="flex-1 text-sm font-semibold text-foreground">Rate this episode</p>{btn("up")}{btn("down")}</div>
      <div role="progressbar" aria-label="Listeners who liked it" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-2 h-1.5 overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1 text-xs text-muted-foreground">{total ? `${pct}% of ${total} listeners liked it` : "No ratings yet"}{cur ? ". Your rating is saved." : ""}</p>
    </div>
  );
});
EpisodeRatingRow.displayName = "EpisodeRatingRow";

export { EpisodeRatingRow };
