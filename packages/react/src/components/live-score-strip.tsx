"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { ChevronDownIcon } from "../lib/icons";

export interface StripGame { id: string; home: string; away: string; homeScore?: number; awayScore?: number; status: string; live?: boolean }
export interface LiveScoreStripProps extends React.HTMLAttributes<HTMLDivElement> {
  games: readonly StripGame[];
  onGameSelect?: (id: string) => void;
}

/** A row of compact scores that scrolls sideways with left and right chevron buttons. Live games say Live in text. Unlike a marquee it never moves on its own. */
const LiveScoreStrip = React.forwardRef<HTMLDivElement, LiveScoreStripProps>(({ games, onGameSelect, className, ...props }, ref) => {
  const box = React.useRef<HTMLUListElement>(null);
  const go = (d: number) => box.current?.scrollBy?.({ left: d * 200, behavior: "smooth" });
  const nav = "flex h-12 w-8 shrink-0 items-center justify-center rounded-md text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="region" aria-label="Live scores" className={cn("flex items-center gap-1 rounded-md border border-border bg-card p-1", className)} {...props}>
      <button type="button" aria-label="Scroll left" onClick={() => go(-1)} className={nav}><ChevronDownIcon className="h-4 w-4 rotate-90" /></button>
      <ul ref={box} className="flex flex-1 gap-1 overflow-x-auto scroll-smooth [scrollbar-width:none]">
        {games.map((g) => <li key={g.id} className="shrink-0"><button type="button" onClick={() => onGameSelect?.(g.id)} className="flex h-12 w-40 flex-col justify-center rounded-md border border-border px-2 text-left text-xs tabular-nums hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="flex justify-between text-foreground"><span className="truncate">{g.home}</span><span className="font-semibold">{g.homeScore ?? "-"}</span></span><span className="flex justify-between text-foreground"><span className="truncate">{g.away}</span><span className="font-semibold">{g.awayScore ?? "-"}</span></span><span className="sr-only">{g.live ? "Live" : g.status}</span></button><span aria-hidden className={cn("block text-center text-[10px] leading-4", g.live ? "font-semibold text-foreground" : "text-muted-foreground")}>{g.live ? "LIVE " : ""}{g.status}</span></li>)}
      </ul>
      <button type="button" aria-label="Scroll right" onClick={() => go(1)} className={nav}><ChevronDownIcon className="h-4 w-4 -rotate-90" /></button>
    </div>
  );
});
LiveScoreStrip.displayName = "LiveScoreStrip";

export { LiveScoreStrip };
