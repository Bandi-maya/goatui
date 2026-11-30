"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioFootwear {
  /** Footwear, for example Tap shoes. */
  label: string;
  /** True when it is allowed on this floor. */
  allowed: boolean;
}

export interface StudioFloor {
  id: string;
  /** Room as written. */
  room: string;
  /** Floor type as written, for example Sprung wood. */
  floor: string;
  /** Footwear rules for the floor. */
  footwear: StudioFootwear[];
}

export interface StudioFloorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rooms and their floors. */
  floors: StudioFloor[];
}

/** A floor type row. Each room with its floor type and a list of footwear, each with Allowed or Not allowed in words and a mark (tick or cross). The rules are the studio's and are written as given. */
const StudioFloorRow = React.forwardRef<HTMLDivElement, StudioFloorRowProps>(({ floors, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
    <ul className="flex flex-col gap-2">
      {floors.map((f) => (
        <li key={f.id} className="rounded-md border-2 border-border bg-card p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{f.room}</p><p className="text-xs text-muted-foreground">{f.floor}</p></div>
          <ul className="mt-1 flex flex-col gap-1">
            {f.footwear.map((w) => (<li key={w.label} className="flex items-center justify-between gap-2 text-xs text-foreground"><span>{w.label}</span><span className="inline-flex items-center gap-1 font-semibold"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={w.allowed ? "M4 10.5l4 4 8-9" : "M5 5l10 10M15 5L5 15"} /></svg>{w.allowed ? "Allowed" : "Not allowed"}</span></li>))}
          </ul>
        </li>
      ))}
    </ul>
    <p role="status" className="mt-1 text-xs font-semibold text-foreground">{floors.length} {floors.length === 1 ? "room" : "rooms"} listed</p>
  </div>
));
StudioFloorRow.displayName = "StudioFloorRow";

export { StudioFloorRow };
