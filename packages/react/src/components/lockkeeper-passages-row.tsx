"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperPassagesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Passages entries, each with its count. */
  hours: LockkeeperPassage[];
}

export interface LockkeeperPassage {
  id: string;
  /** Hour as written, such as 11:00. */
  label: string;
  /** Boats through in that hour. */
  boats: number;
}

/** A passages row. A bar for each hour, drawn across and as long as its boats with the hour beside it, the busiest solid, and a line in words (Passages 4 hours, 22 boats, busiest 11:00). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperPassagesRow = React.forwardRef<HTMLDivElement, LockkeeperPassagesRowProps>(({ hours, className, ...props }, ref) => {
  const total = hours.reduce((a, x) => a + x.boats, 0);
  const top = Math.max(0, ...hours.map((x) => x.boats));
  const most = hours.find((x) => x.boats === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{hours.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-12 shrink-0">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.boats / top) * 70 : 8)}%` }} /><span className="ml-auto">{x.boats}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hours.length === 0 || !most || total === 0 ? "Passages no boats" : `Passages ${hours.length} ${hours.length === 1 ? "hour" : "hours"}, ${total} ${total === 1 ? "boat" : "boats"}, busiest ${most.label}`}</p>
    </div>
  );
});
LockkeeperPassagesRow.displayName = "LockkeeperPassagesRow";

export { LockkeeperPassagesRow };
