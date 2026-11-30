"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AuctionClockTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds left until the lot closes. Counts down on its own while mounted. */
  secondsLeft: number;
  /** Lot label, for example Lot 14. */
  lot?: string;
  /** Seconds under which the tile says Closing soon. */
  soonAt?: number;
  onClosed?: () => void;
}

const two = (n: number) => String(n).padStart(2, "0");

/** A live closing clock for one lot. Days, hours, minutes and seconds in separate boxes with unit words under them, and a status line: Open, Closing soon or Closed. The status carries a mark when it is closing soon, so it never relies on colour. */
const AuctionClockTile = React.forwardRef<HTMLDivElement, AuctionClockTileProps>(({ secondsLeft, lot, soonAt = 300, onClosed, className, ...props }, ref) => {
  const [left, setLeft] = React.useState(Math.max(0, Math.floor(secondsLeft))), cb = React.useRef(onClosed); cb.current = onClosed;
  React.useEffect(() => { setLeft(Math.max(0, Math.floor(secondsLeft))); }, [secondsLeft]);
  React.useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => { setLeft(left - 1); if (left - 1 === 0) cb.current?.(); }, 1000);
    return () => clearTimeout(t);
  }, [left]);
  const d = Math.floor(left / 86400), h = Math.floor((left % 86400) / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
  const status = left === 0 ? "Closed" : left <= soonAt ? "Closing soon" : "Open";
  const cells: [string, string][] = [[two(d), "days"], [two(h), "hrs"], [two(m), "min"], [two(s), "sec"]];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border bg-card p-3", left > 0 && left <= soonAt ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{lot ?? "Lot"} closes in</p><p className="text-xs font-semibold text-foreground">{status === "Closing soon" && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{status}</p></div>
      <div role="timer" aria-label={left === 0 ? "Closed" : `${d} days ${h} hours ${m} minutes ${s} seconds left`} className="mt-2 grid grid-cols-4 gap-1.5">
        {cells.map(([v, u]) => <div key={u} aria-hidden className="rounded-md border border-border py-1.5 text-center"><p className="text-2xl font-semibold tabular-nums leading-none text-foreground">{v}</p><p className="mt-1 text-[11px] text-muted-foreground">{u}</p></div>)}
      </div>
    </div>
  );
});
AuctionClockTile.displayName = "AuctionClockTile";

export { AuctionClockTile };
