"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerMapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Maps printed by course. */
  maps: OrienteerMapCount[];
}

export interface OrienteerMapCount {
  id: string;
  /** Course as written. */
  label: string;
  /** Maps printed. */
  count: number;
}

/** A maps printed row. One line for each course with a bar sized by its map count and the count at the right, and a line in words (Maps Red 40, Blue 25, 65 in all). Counts are props from the tent, nothing is advised. */
const OrienteerMapsRow = React.forwardRef<HTMLDivElement, OrienteerMapsRowProps>(({ maps, className, ...props }, ref) => {
  const max = Math.max(1, ...maps.map((m) => m.count));
  const total = maps.reduce((a, m) => a + m.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{maps.map((m) => (<li key={m.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{m.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(m.count / max) * 100}%` }} /></span><span className="w-8 text-right tabular-nums">{m.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Maps ${maps.map((m) => `${m.label} ${m.count}`).join(", ")}, ${total} in all`}</p>
    </div>
  );
});
OrienteerMapsRow.displayName = "OrienteerMapsRow";

export { OrienteerMapsRow };
