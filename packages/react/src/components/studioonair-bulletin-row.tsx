"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairBulletinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bulletin items in reading order. */
  items: StudioonairItem[];
}

export interface StudioonairItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Read time in seconds. */
  seconds: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A news bulletin row. One line for each item with its read time as minutes and seconds, and a line in words (Bulletin 3 items, 4:10 read time). Seconds are props from the desk, nothing is advised. */
const StudioonairBulletinRow = React.forwardRef<HTMLDivElement, StudioonairBulletinRowProps>(({ items, className, ...props }, ref) => {
  const total = items.reduce((a, i) => a + i.seconds, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col">{items.map((i, n) => (<li key={i.id} className="flex items-center gap-2 border-b-2 border-border py-1 text-xs font-semibold text-foreground last:border-b-0"><span className="w-4 tabular-nums">{n + 1}</span><span className="flex-1">{i.label}</span><span className="tabular-nums">{clock(i.seconds)}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bulletin ${plural(items.length, "item")}, ${clock(total)} read time`}</p>
    </div>
  );
});
StudioonairBulletinRow.displayName = "StudioonairBulletinRow";

export { StudioonairBulletinRow };
