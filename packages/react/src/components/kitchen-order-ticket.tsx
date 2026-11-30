"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TicketLine { qty: number; name: string; note?: string }

export interface KitchenOrderTicketProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Order number, for example 42. */
  number: string;
  /** Channel, for example Dine in, Pickup, Window. */
  channel: string;
  lines: readonly TicketLine[];
  /** Seconds since the order was placed. The parent keeps the clock. */
  elapsed: number;
  /** Target time in seconds. */
  target?: number;
  onDone?: () => void;
  onBump?: () => void;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** An order queue ticket. A number and channel, the lines with quantity and notes, and a timer shown as m:ss with a word for its state: On time, Slow (past the target) or Late (past one and a half times the target). The border gets heavier and dashed when late. The parent supplies elapsed seconds. */
const KitchenOrderTicket = React.forwardRef<HTMLDivElement, KitchenOrderTicketProps>(({ number, channel, lines, elapsed, target = 600, onDone, onBump, className, ...props }, ref) => {
  const st = elapsed >= target * 1.5 ? "Late" : elapsed >= target ? "Slow" : "On time";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border bg-card", st === "Late" ? "border-2 border-dashed border-foreground" : st === "Slow" ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b border-border p-3"><div><p className="text-lg font-semibold text-foreground">#{number}</p><p className="text-xs text-muted-foreground">{channel}</p></div><div className="text-right"><p role="timer" aria-label="Time since order" className="text-lg font-semibold tabular-nums text-foreground">{mmss(elapsed)}</p><p className="text-xs font-semibold text-foreground">{st !== "On time" && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{st}</p></div></div>
      <ul className="flex flex-col gap-1 p-3">{lines.map((l, i) => <li key={i} className="text-sm text-foreground"><span className="font-semibold tabular-nums">{l.qty} x</span> {l.name}{l.note && <span className="block pl-6 text-xs italic text-muted-foreground">{l.note}</span>}</li>)}</ul>
      <div className="flex gap-2 border-t border-border p-3"><button type="button" onClick={onDone} className={cn("min-h-10 flex-1 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", F)}>Done</button><button type="button" onClick={onBump} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}>Bump</button></div>
    </div>
  );
});
KitchenOrderTicket.displayName = "KitchenOrderTicket";

export { KitchenOrderTicket };
