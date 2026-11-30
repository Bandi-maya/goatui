"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoomBedTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Room number text, for example 412. */
  room: string;
  /** Bed label, for example 2 or B. */
  bed: string;
  /** Ward name. */
  ward: string;
  /** Floor number. */
  floor: number;
  /** Optional visitor precaution, for example Masks required. Shown in words with a mark. */
  precaution?: string;
}

/** A room and bed number tile. A big room number, the bed, the ward and floor in words, and an optional precaution line drawn with a dashed frame and a mark. */
const RoomBedTile = React.forwardRef<HTMLDivElement, RoomBedTileProps>(({ room, bed, ward, floor, precaution, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 border-border bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Room and bed</p>
    <p className="mt-1 flex items-baseline gap-3 text-foreground"><span className="text-5xl font-bold tabular-nums">{room}</span><span className="text-lg font-semibold">Bed {bed}</span></p>
    <p className="mt-1 text-sm text-foreground">{ward}, floor {floor}</p>
    {precaution && <p role="note" className="mt-3 inline-flex items-center gap-1.5 rounded-md border-2 border-dashed border-foreground px-2 py-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3l8 14H2zM10 8v4M10 14.5v.5" /></svg>{precaution}</p>}
  </div>
));
RoomBedTile.displayName = "RoomBedTile";

export { RoomBedTile };
