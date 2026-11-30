"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerBoardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Results in place order. */
  places: OrienteerPlace[];
}

export interface OrienteerPlace {
  id: string;
  /** Runner as written. */
  label: string;
  /** Finish time in seconds. */
  seconds: number;
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A results board row. One line for each place with the place number, the name, the time and the gap to first, and a line in words (Board 3 places, first Ava 21:40, last Cy 24:05, gap 2:25). Times are props in seconds from the tent, nothing is advised. */
const OrienteerBoardRow = React.forwardRef<HTMLDivElement, OrienteerBoardRowProps>(({ places, className, ...props }, ref) => {
  const first = places[0];
  const last = places[places.length - 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1">{places.map((p, i) => (<li key={p.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className={cn("inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-foreground text-xs font-bold", i === 0 ? "bg-foreground text-card" : "")}>{i + 1}</span><span className="flex-1">{p.label}</span><span className="tabular-nums">{mmss(p.seconds)}</span><span className="w-12 text-right tabular-nums">{i === 0 ? "" : `+${mmss(p.seconds - first.seconds)}`}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{places.length === 0 ? "Board no places" : `Board ${plural(places.length, "place")}, first ${first.label} ${mmss(first.seconds)}, last ${last.label} ${mmss(last.seconds)}, gap ${mmss(last.seconds - first.seconds)}`}</p>
    </div>
  );
});
OrienteerBoardRow.displayName = "OrienteerBoardRow";

export { OrienteerBoardRow };
