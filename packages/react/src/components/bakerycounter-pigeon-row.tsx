"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterPigeonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pigeonholes for pre-orders. */
  holes: BakerycounterHole[];
}

export interface BakerycounterHole {
  id: string;
  /** Hole letter as written. */
  letter: string;
  /** True when an order sits in the hole. */
  filled: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A pre-order pigeonholes row. A cell for each hole with its letter, solid with a tick when an order sits in it and dashed when empty, and a line in words (Pigeon 6 holes, 4 filled, 2 empty). States are props from the desk, nothing is advised. */
const BakerycounterPigeonRow = React.forwardRef<HTMLDivElement, BakerycounterPigeonRowProps>(({ holes, className, ...props }, ref) => {
  const f = holes.filter((h) => h.filled).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-6 gap-1.5">{holes.map((h) => (<li key={h.id} className={cn("flex h-10 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", h.filled ? "bg-foreground text-background" : "border-dashed text-foreground")}><span>{h.letter}</span>{h.filled ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{holes.length === 0 ? "Pigeon none listed" : `Pigeon ${plural(holes.length, "hole")}, ${f} filled, ${holes.length - f} empty`}</p>
    </div>
  );
});
BakerycounterPigeonRow.displayName = "BakerycounterPigeonRow";

export { BakerycounterPigeonRow };
