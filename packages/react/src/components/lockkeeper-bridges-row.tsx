"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperBridgesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bridges entries, each with its count. */
  heights: LockkeeperBridge[];
}

export interface LockkeeperBridge {
  id: string;
  /** Headroom in metres. */
  m: number;
  /** Bridges at that headroom. */
  bridges: number;
}

/** A bridges row. An arch for each headroom with the metres and count under it, the highest solid, and a line in words (Bridges 3 heights, 6 bridges, highest 2.8 m). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperBridgesRow = React.forwardRef<HTMLDivElement, LockkeeperBridgesRowProps>(({ heights, className, ...props }, ref) => {
  const total = heights.reduce((a, x) => a + x.bridges, 0);
  const top = Math.max(0, ...heights.map((x) => x.m));
  const most = heights.find((x) => x.m === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{heights.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 20v-6a9 9 0 0118 0v6" /></svg><span>{x.bridges}</span><span>{x.m}{" m"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{heights.length === 0 || !most || total === 0 ? "Bridges none on the reach" : `Bridges ${heights.length} ${heights.length === 1 ? "height" : "heights"}, ${total} ${total === 1 ? "bridge" : "bridges"}, highest ${most.m} m`}</p>
    </div>
  );
});
LockkeeperBridgesRow.displayName = "LockkeeperBridgesRow";

export { LockkeeperBridgesRow };
