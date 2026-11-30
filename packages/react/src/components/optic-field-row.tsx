"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticFieldEye {
  id: string;
  /** Eye as written, for example Left eye. */
  eye: string;
  /** Points tested. */
  points: number;
  /** Points missed, as recorded by the machine. */
  missed: number;
}

export interface OpticFieldRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** One entry per eye. */
  eyes: OpticFieldEye[];
  /** Date of the test, as written. */
  testedOn?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A field test result row. One line per eye with a bar split into points seen (solid) and points missed (outlined), and the count in words (0 of 54 points missed, 3 of 54 points missed) with a plain or warning frame. The counts are recorded by the machine and nothing is read into them. */
const OpticFieldRow = React.forwardRef<HTMLDivElement, OpticFieldRowProps>(({ eyes, testedOn, className, ...props }, ref) => {
  const total = eyes.reduce((s, e) => s + e.missed, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {eyes.map((e) => { const seen = Math.max(0, e.points - e.missed); const pct = e.points > 0 ? (seen / e.points) * 100 : 0; return (
          <li key={e.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[e.missed > 0 ? "warning" : "plain"])}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{e.eye}</p><p className="text-xs font-semibold text-foreground">{e.missed} of {e.points} points missed</p></div>
            <div aria-hidden className="mt-2 flex h-3 w-full overflow-hidden rounded-sm border-2 border-foreground"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{testedOn ? `Tested ${testedOn}, ` : ""}{total === 0 ? "no points missed" : `${plural(total, "point")} missed in all`}</p>
    </div>
  );
});
OpticFieldRow.displayName = "OpticFieldRow";

export { OpticFieldRow };
