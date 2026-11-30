"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentFleetSize {
  id: string;
  /** Tent size as written, for example Dome 4. */
  name: string;
  /** Tents in the shop. */
  inCount: number;
  /** Tents out on hire. */
  outCount: number;
  /** Tents in repair. */
  repairCount: number;
}

export interface TentFleetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tent sizes in the fleet. */
  sizes: TentFleetSize[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A fleet state row. For each size a bar split into solid for in, outlined for out and dashed for in repair, with the counts in words (3 in, 5 out, 1 in repair), and a line for the whole fleet (6 of 16 tents in, 9 out, 1 in repair). Counts are props from the shop, nothing is booked. */
const TentFleetRow = React.forwardRef<HTMLDivElement, TentFleetRowProps>(({ sizes, className, ...props }, ref) => {
  const sum = (k: "inCount" | "outCount" | "repairCount") => sizes.reduce((a, s) => a + s[k], 0);
  const total = sum("inCount") + sum("outCount") + sum("repairCount");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {sizes.map((s) => { const t = Math.max(1, s.inCount + s.outCount + s.repairCount); return (
          <li key={s.id}>
            <p className="flex justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{s.name}</span><span>{s.inCount} in, {s.outCount} out, {s.repairCount} in repair</span></p>
            <div aria-hidden className="mt-1 flex h-3 w-full overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${(s.inCount / t) * 100}%` }} /><span className="block h-full bg-card" style={{ width: `${(s.outCount / t) * 100}%` }} /><span className="block h-full border-l-2 border-dashed border-foreground bg-muted" style={{ width: `${(s.repairCount / t) * 100}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sum("inCount")} of {plural(total, "tent")} in, {sum("outCount")} out, {sum("repairCount")} in repair</p>
    </div>
  );
});
TentFleetRow.displayName = "TentFleetRow";

export { TentFleetRow };
