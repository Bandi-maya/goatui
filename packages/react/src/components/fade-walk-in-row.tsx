"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeWalkInRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Your ticket number. */
  ticket: number;
  /** Ticket number being served now. */
  nowServing: number;
  /** Wait estimate in minutes, as the shop states it. */
  waitMinutes?: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A walk-in queue row. The ticket and the one being served, one dot for each person ahead (up to 10) and the state in words (3 ahead of you, about 25 min, or Your turn, or Served). The frame turns to the success token on your turn. Numbers and the wait are props from the shop, nothing is estimated. */
const FadeWalkInRow = React.forwardRef<HTMLDivElement, FadeWalkInRowProps>(({ ticket, nowServing, waitMinutes, className, ...props }, ref) => {
  const ahead = ticket - nowServing;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ahead === 0 ? "success" : "plain"], className)} {...props}>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>Your ticket {ticket}</span><span>Now serving {nowServing}</span></div>
      {ahead > 0 && <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: Math.min(ahead, 10) }, (_, i) => <span key={i} className="block h-3 w-3 rounded-full border-2 border-foreground bg-foreground" />)}</div>}
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">{ahead === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{ahead < 0 ? "Served" : ahead === 0 ? "Your turn" : `${ahead} ahead of you${waitMinutes !== undefined ? `, about ${waitMinutes} min` : ""}`}</p>
    </div>
  );
});
FadeWalkInRow.displayName = "FadeWalkInRow";

export { FadeWalkInRow };
