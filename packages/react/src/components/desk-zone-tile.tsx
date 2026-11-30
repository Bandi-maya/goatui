"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeskZoneTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  zone: string;
  floor?: string;
  total: number;
  /** Desks still free for the chosen day. */
  free: number;
  /** Short facts such as Window, Quiet, Standing desks. */
  tags?: readonly string[];
  onBook?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A desk zone on a floor. The free count is the big number, a ten step bar shows how full it is, the state is written as Open, Filling up or Full, and a Book a desk button turns into Join waitlist when nothing is free. */
const DeskZoneTile = React.forwardRef<HTMLDivElement, DeskZoneTileProps>(({ zone, floor, total, free, tags = [], onBook, className, ...props }, ref) => {
  const used = Math.max(0, total - free), steps = total > 0 ? Math.round((used / total) * 10) : 0, full = free <= 0, state = full ? "Full" : free / total <= 0.2 ? "Filling up" : "Open";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", full ? "border-border" : "border-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{zone}</p>{floor && <p className="text-xs text-muted-foreground">{floor}</p>}</div>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{free}<span className="text-sm font-normal text-muted-foreground"> of {total} desks free</span></p>
      <div role="img" aria-label={`${used} of ${total} desks taken`} className="mt-2 flex gap-0.5">{Array.from({ length: 10 }, (_, i) => <span key={i} className={cn("h-2 flex-1 rounded-sm border border-foreground", i < steps ? "bg-foreground" : "bg-transparent")} />)}</div>
      <p className="mt-1 text-xs font-semibold text-foreground">{state}</p>
      {tags.length > 0 && <ul className="mt-2 flex flex-wrap gap-1">{tags.map((t) => <li key={t} className="rounded-md border border-border px-1.5 text-xs text-muted-foreground">{t}</li>)}</ul>}
      {onBook && <button type="button" onClick={onBook} className={cn("mt-3 min-h-10 w-full rounded-md border-2 border-foreground px-3 text-sm font-semibold", full ? "text-foreground" : "bg-foreground text-background", focus)}>{full ? "Join waitlist" : "Book a desk"}</button>}
    </div>
  );
});
DeskZoneTile.displayName = "DeskZoneTile";

export { DeskZoneTile };
