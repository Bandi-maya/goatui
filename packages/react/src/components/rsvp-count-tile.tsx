"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RsvpCountTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Children invited. */
  invited: number;
  yes: number;
  maybe: number;
  no: number;
}

/** A guest list RSVP count tile. A big count of children coming, a bar split by answer (solid for yes, dashed for maybe, hollow for no, grey for waiting), and a legend with the words and numbers. A line says how many have not answered. */
const RsvpCountTile = React.forwardRef<HTMLDivElement, RsvpCountTileProps>(({ invited, yes, maybe, no, className, ...props }, ref) => {
  const waiting = Math.max(0, invited - yes - maybe - no);
  const seg = (n: number) => `${invited > 0 ? (n / invited) * 100 : 0}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Guest list</p>
      <p className="mt-1 flex items-baseline gap-2"><span className="text-4xl font-semibold tabular-nums leading-none text-foreground">{yes}</span><span className="text-sm font-semibold text-foreground">coming of {invited} invited</span></p>
      <div role="img" aria-label={`${yes} yes, ${maybe} maybe, ${no} no, ${waiting} waiting`} className="mt-3 flex h-4 overflow-hidden rounded-sm border-2 border-foreground">
        <span className="bg-foreground" style={{ width: seg(yes) }} />
        <span className="border-l-2 border-dashed border-foreground bg-muted" style={{ width: seg(maybe) }} />
        <span className="border-l-2 border-foreground bg-card" style={{ width: seg(no) }} />
        <span className="flex-1 bg-muted" />
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs tabular-nums text-foreground">
        <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-foreground" />Yes {yes}</li>
        <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm border-2 border-dashed border-foreground" />Maybe {maybe}</li>
        <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm border-2 border-foreground" />No {no}</li>
        <li className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-muted" />Waiting {waiting}</li>
      </ul>
      <p className="mt-2 border-t border-border pt-2 text-xs font-semibold text-foreground">{waiting === 0 ? "Everyone has answered" : `Still waiting on ${waiting}`}</p>
    </div>
  );
});
RsvpCountTile.displayName = "RsvpCountTile";

export { RsvpCountTile };
