"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolHotspotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rooms with the number of finds in each. */
  rooms: PestcontrolRoom[];
}

export interface PestcontrolRoom {
  id: string;
  /** Room as written. */
  label: string;
  /** Finds in the room. */
  finds: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A room finds row. A cell for each room with its name, solid with the count of finds or an outline with the word none, and a line in words (Hotspots 6 rooms, 2 with finds). Counts are props from the desk, nothing is advised. */
const PestcontrolHotspotsRow = React.forwardRef<HTMLDivElement, PestcontrolHotspotsRowProps>(({ rooms, className, ...props }, ref) => {
  const n = rooms.filter((r) => r.finds > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{rooms.map((r) => (<li key={r.id} className={cn("flex flex-col items-center rounded-md border-2 border-foreground px-1 py-1.5 text-xs font-bold tabular-nums", r.finds > 0 ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{r.label}</span><span className="font-semibold">{r.finds > 0 ? plural(r.finds, "find") : "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{rooms.length === 0 ? "Hotspots none listed" : `Hotspots ${plural(rooms.length, "room")}, ${n} with finds`}</p>
    </div>
  );
});
PestcontrolHotspotsRow.displayName = "PestcontrolHotspotsRow";

export { PestcontrolHotspotsRow };
