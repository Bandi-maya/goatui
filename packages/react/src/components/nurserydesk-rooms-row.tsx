"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskRoomsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Children still in each room. */
  rooms: NurserydeskRoomCount[];
}

export interface NurserydeskRoomCount {
  id: string;
  /** Room as written. */
  label: string;
  /** Children still in the room. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A children in rooms row. One bar for each room sized by its count with the count at the right, and a line in words (Rooms Robins 4, Wrens 2, 6 children in, or Rooms Robins 0, Wrens 0, none in). Counts are props from the desk, nothing is advised. */
const NurserydeskRoomsRow = React.forwardRef<HTMLDivElement, NurserydeskRoomsRowProps>(({ rooms, className, ...props }, ref) => {
  const max = Math.max(1, ...rooms.map((r) => r.count));
  const total = rooms.reduce((a, r) => a + r.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{rooms.map((r) => (<li key={r.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0">{r.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(r.count / max) * 100}%` }} /></span><span className="w-5 text-right">{r.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? `Rooms ${rooms.map((r) => `${r.label} ${r.count}`).join(", ")}, none in` : `Rooms ${rooms.map((r) => `${r.label} ${r.count}`).join(", ")}, ${total} ${total === 1 ? "child" : "children"} in`}</p>
    </div>
  );
});
NurserydeskRoomsRow.displayName = "NurserydeskRoomsRow";

export { NurserydeskRoomsRow };
