"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LineupPlayer { id: string; name: string; number: number; /** Row from goal (0) to attack. */ line: number; /** Position inside the row from left to right, 0 to 1. */ x: number }
export interface LineupPitchProps extends React.HTMLAttributes<HTMLDivElement> {
  players: readonly LineupPlayer[];
  /** Number of lines, including the goalkeeper line. */
  lines?: number;
  formation?: string;
  selectedId?: string | null;
  onPlayerSelect?: (id: string) => void;
}

/** A pitch with players by line and position. Own goal at the bottom. Shirt numbers sit in the dots, names below, and a press selects. Pitch markings are plain lines, no grass texture. */
const LineupPitch = React.forwardRef<HTMLDivElement, LineupPitchProps>(({ players, lines = 5, formation, selectedId, onPlayerSelect, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
    {formation && <p className="mb-1 text-xs tabular-nums text-muted-foreground">Formation {formation}</p>}
    <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-border bg-muted">
      <svg aria-hidden viewBox="0 0 300 400" className="absolute inset-0 h-full w-full text-border" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="12" y="12" width="276" height="376" /><path d="M12 200H288" /><circle cx="150" cy="200" r="36" /><rect x="90" y="12" width="120" height="56" /><rect x="90" y="332" width="120" height="56" /></svg>
      <ul>{players.map((p) => { const on = selectedId === p.id; return (
        <li key={p.id} className="absolute -translate-x-1/2 translate-y-1/2" style={{ left: `${8 + p.x * 84}%`, bottom: `${8 + (p.line / Math.max(lines - 1, 1)) * 80}%` }}>
          <button type="button" aria-pressed={on} aria-label={`${p.name}, number ${p.number}`} onClick={() => onPlayerSelect?.(p.id)} className="flex flex-col items-center gap-0.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className={cn("flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-transform active:scale-[0.96]", on ? "border-foreground bg-foreground text-background" : "border-foreground bg-card text-foreground")}>{p.number}</span>
            <span className="max-w-16 truncate rounded-sm bg-card/90 px-1 text-[10px] text-foreground">{p.name}</span>
          </button></li>); })}</ul>
    </div>
  </div>
));
LineupPitch.displayName = "LineupPitch";

export { LineupPitch };
