"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterVersusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Loaves and buns sold today. */
  today: number;
  /** Loaves and buns sold at the same hour yesterday. */
  yesterday: number;
}


/** A today against yesterday row. Two bars sized by the counts, today solid and yesterday dashed, and a line in words (Versus 120 today, 14 more than yesterday). Counts are props from the desk, nothing is advised. */
const BakerycounterVersusRow = React.forwardRef<HTMLDivElement, BakerycounterVersusRowProps>(({ today, yesterday, className, ...props }, ref) => {
  const top = Math.max(today, yesterday, 1);
  const diff = today - yesterday;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">
        <li className="flex items-center gap-2"><span className="w-16 shrink-0">today</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(today / top) * 100}%` }} /></span><span className="w-8 shrink-0 text-right">{today}</span></li>
        <li className="flex items-center gap-2"><span className="w-16 shrink-0">yesterday</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-dashed border-foreground" style={{ width: `${(yesterday / top) * 100}%` }} /></span><span className="w-8 shrink-0 text-right">{yesterday}</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{diff === 0 ? `Versus ${today} today, same as yesterday` : `Versus ${today} today, ${Math.abs(diff)} ${diff > 0 ? "more" : "fewer"} than yesterday`}</p>
    </div>
  );
});
BakerycounterVersusRow.displayName = "BakerycounterVersusRow";

export { BakerycounterVersusRow };
