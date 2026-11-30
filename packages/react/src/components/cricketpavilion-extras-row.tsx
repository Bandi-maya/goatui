"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionExtrasRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wides. */
  wides: number;
  /** No balls. */
  noBalls: number;
  /** Byes. */
  byes: number;
  /** Leg byes. */
  legByes: number;
}


/** An extras row. Four cells for wides, no balls, byes and leg byes with the count large and the name under it, and a line in words (Extras 9, wides 4, no balls 1, byes 3, leg byes 1). Counts are props from the desk, nothing is advised. */
const CricketpavilionExtrasRow = React.forwardRef<HTMLDivElement, CricketpavilionExtrasRowProps>(({ wides, noBalls, byes, legByes, className, ...props }, ref) => {
  const rows: [string, number][] = [["wides", wides], ["no balls", noBalls], ["byes", byes], ["leg byes", legByes]];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-4 gap-1">{rows.map(([k, v]) => (<li key={k} className={cn("rounded-md border-2 px-1 py-1 text-center text-foreground", v === 0 ? "border-dashed border-border" : "border-foreground")}><p className="text-base font-bold tabular-nums">{v}</p><p className="text-xs font-semibold">{k}</p></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Extras ${wides + noBalls + byes + legByes}, ${rows.map(([k, v]) => `${k} ${v}`).join(", ")}`}</p>
    </div>
  );
});
CricketpavilionExtrasRow.displayName = "CricketpavilionExtrasRow";

export { CricketpavilionExtrasRow };
