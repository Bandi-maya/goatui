"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingRoomsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rooms with their state. */
  rooms: PiercingRoom[];
}

export interface PiercingRoom {
  id: string;
  /** Room as written. */
  label: string;
  /** State of the room. */
  state: "free" | "in use" | "cleaning";
}

/** A piercing rooms row. A door tile for each room with the word free, in use or cleaning, solid for in use, an outline for free and a heavy outline for cleaning, and a line in words (Rooms 3, 1 free, 1 in use, 1 cleaning). States are props from the desk, nothing is advised. */
const PiercingRoomsRow = React.forwardRef<HTMLDivElement, PiercingRoomsRowProps>(({ rooms, className, ...props }, ref) => {
  const c = (s: PiercingRoom["state"]) => rooms.filter((r) => r.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{rooms.map((r) => (<li key={r.id} className={cn("flex h-16 w-20 flex-col items-center justify-end rounded-t-md border-2 border-foreground pb-1 text-xs font-bold", r.state === "in use" ? "bg-foreground text-background" : "bg-card text-foreground", r.state === "cleaning" && "border-4")}><span>{r.label}</span><span className="font-semibold">{r.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{rooms.length === 0 ? "Rooms none listed" : `Rooms ${rooms.length}, ${c("free")} free, ${c("in use")} in use, ${c("cleaning")} cleaning`}</p>
    </div>
  );
});
PiercingRoomsRow.displayName = "PiercingRoomsRow";

export { PiercingRoomsRow };
