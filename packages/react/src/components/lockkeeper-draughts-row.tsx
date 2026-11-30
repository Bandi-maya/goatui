"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperDraughtsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Draughts entries, each with its count. */
  bands: LockkeeperDraught[];
}

export interface LockkeeperDraught {
  id: string;
  /** Draught in centimetres. */
  cm: number;
  /** Boats in that draught band. */
  boats: number;
}

/** A draughts row. A hull for each draught band with a keel that dips deeper for a bigger draught, and a line in words (Draughts 3 bands, 14 boats, deepest 90 cm). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperDraughtsRow = React.forwardRef<HTMLDivElement, LockkeeperDraughtsRowProps>(({ bands, className, ...props }, ref) => {
  const total = bands.reduce((a, x) => a + x.boats, 0);
  const top = Math.max(0, ...bands.map((x) => x.cm));
  const most = bands.find((x) => x.cm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bands.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 8h20l-3 5H5zM12 13v8" /></svg><span>{x.boats}</span><span>{x.cm}{" cm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 || !most || total === 0 ? "Draughts none logged" : `Draughts ${bands.length} ${bands.length === 1 ? "band" : "bands"}, ${total} ${total === 1 ? "boat" : "boats"}, deepest ${most.cm} cm`}</p>
    </div>
  );
});
LockkeeperDraughtsRow.displayName = "LockkeeperDraughtsRow";

export { LockkeeperDraughtsRow };
