"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserLengthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Length before the cut. */
  before: number;
  /** Length after the cut. */
  after: number;
  /** Unit shown after each length. Defaults to cm. */
  unit?: string;
}


/** A cut length row. Two bars sized by the lengths, the outline for before and the solid one for after, and a line in words (Length 40 cm to 25 cm, 15 cm off). Lengths are props from the desk, nothing is advised. */
const HairdresserLengthRow = React.forwardRef<HTMLDivElement, HairdresserLengthRowProps>(({ before, after, unit = "cm", className, ...props }, ref) => {
  const top = Math.max(before, after, 1);
  const diff = Math.round((before - after) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">
        <li className="flex items-center gap-2"><span className="w-12 shrink-0">before</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-card" style={{ width: `${(before / top) * 100}%` }} /></span><span className="w-14 shrink-0 text-right">{`${before} ${unit}`}</span></li>
        <li className="flex items-center gap-2"><span className="w-12 shrink-0">after</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(after / top) * 100}%` }} /></span><span className="w-14 shrink-0 text-right">{`${after} ${unit}`}</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{diff === 0 ? `Length ${before} ${unit}, no change` : `Length ${before} ${unit} to ${after} ${unit}, ${Math.abs(diff)} ${unit} ${diff > 0 ? "off" : "added"}`}</p>
    </div>
  );
});
HairdresserLengthRow.displayName = "HairdresserLengthRow";

export { HairdresserLengthRow };
