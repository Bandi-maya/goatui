"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineMatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Top border in centimetres. */
  top: number;
  /** Side border in centimetres. */
  side: number;
  /** Bottom border in centimetres. */
  bottom: number;
}


/** A mat border row. Three bars for the top, side and bottom borders sized by their width and a line in words (Top 5, sides 5, bottom 6 cm, bottom weighted, or even border, or uneven border). Borders are props from the counter, nothing is advised. */
const MouldlineMatRow = React.forwardRef<HTMLDivElement, MouldlineMatRowProps>(({ top, side, bottom, className, ...props }, ref) => {
  const max = Math.max(top, side, bottom, 1);
  const word = top === side && side === bottom ? "even border" : bottom > top && top === side ? "bottom weighted" : "uneven border";
  const rows = [["Top", top], ["Sides", side], ["Bottom", bottom]] as const;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">
        {rows.map(([l, v]) => (
          <div key={l} className="flex items-center gap-3"><span className="w-14 text-xs font-semibold text-foreground">{l}</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(v / max) * 55}%` }} /><span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">{`${v} cm`}</span></div>))}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Top ${top}, sides ${side}, bottom ${bottom} cm, ${word}`}</p>
    </div>
  );
});
MouldlineMatRow.displayName = "MouldlineMatRow";

export { MouldlineMatRow };
