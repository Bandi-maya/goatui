"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseClassesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vehicle classes with the crossings today. */
  classes: TollhouseClass[];
}

export interface TollhouseClass {
  id: string;
  /** Class as written, such as Cars. */
  label: string;
  /** Vehicles counted today. */
  vehicles: number;
}

/** A crossings by class row. A block for each vehicle class with two wheels under it and its count in it, the largest class solid, and a line in words (Classes 3, 40 vehicles, most Cars). Counts are props from the booth, display only, nothing is advised. */
const TollhouseClassesRow = React.forwardRef<HTMLDivElement, TollhouseClassesRowProps>(({ classes, className, ...props }, ref) => {
  const total = classes.reduce((a, c) => a + c.vehicles, 0);
  const top = Math.max(0, ...classes.map((c) => c.vehicles));
  const most = classes.find((c) => c.vehicles === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-2 text-xs font-bold tabular-nums">{classes.map((c) => (<li key={c.id} className="flex min-w-0 flex-1 flex-col items-center"><span className={cn("flex h-9 w-full items-center justify-center rounded-md border-2 border-foreground", c === most ? "bg-foreground text-background" : "bg-card text-foreground")}>{c.vehicles}</span><span className="-mt-1 flex w-3/4 justify-between"><span className="block h-3 w-3 rounded-full border-2 border-foreground bg-card" /><span className="block h-3 w-3 rounded-full border-2 border-foreground bg-card" /></span><span className="mt-0.5 max-w-full truncate text-foreground">{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{classes.length === 0 || !most || total === 0 ? "Classes none counted" : `Classes ${classes.length}, ${total} ${total === 1 ? "vehicle" : "vehicles"}, most ${most.label}`}</p>
    </div>
  );
});
TollhouseClassesRow.displayName = "TollhouseClassesRow";

export { TollhouseClassesRow };
