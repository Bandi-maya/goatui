"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperCraftRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Craft entries, each with its count. */
  types: LockkeeperCraft[];
}

export interface LockkeeperCraft {
  id: string;
  /** Boat type as written, such as Narrowboat. */
  label: string;
  /** Boats through the lock. */
  boats: number;
}

/** A craft row. A hull mark for each boat type with its count, the largest solid, and a line in words (Craft 3 types, 18 boats, most Narrowboat). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperCraftRow = React.forwardRef<HTMLDivElement, LockkeeperCraftRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, x) => a + x.boats, 0);
  const top = Math.max(0, ...types.map((x) => x.boats));
  const most = types.find((x) => x.boats === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{types.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 14h20l-3 5H5z" /></svg><span>{x.boats}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Craft none through" : `Craft ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "boat" : "boats"}, most ${most.label}`}</p>
    </div>
  );
});
LockkeeperCraftRow.displayName = "LockkeeperCraftRow";

export { LockkeeperCraftRow };
