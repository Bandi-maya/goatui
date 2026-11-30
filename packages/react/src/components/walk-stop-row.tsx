"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type WalkStopKind = "meal" | "water";

export interface WalkStop {
  id: string;
  /** Distance from the start, as a number. */
  km: number;
  /** Place text. */
  place: string;
  kind: WalkStopKind;
  /** Note, for example Packed lunch handed out. */
  note?: string;
}

export interface WalkStopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops on the day in order of distance. */
  stops: WalkStop[];
  /** Distance unit text. Defaults to km. */
  unit?: string;
}

/** A meal and water stop row. Stops along the day by distance from the start, each as Meal stop or Water refill in words with a solid or dashed marker and an optional note. Distances and places are props. */
const WalkStopRow = React.forwardRef<HTMLDivElement, WalkStopRowProps>(({ stops, unit = "km", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol className="flex flex-col">
      {stops.map((s, i) => (
        <li key={s.id} className="flex gap-3 text-xs">
          <span className="flex flex-col items-center"><span aria-hidden className={cn("h-4 w-4 shrink-0 rounded-md border-2", s.kind === "meal" ? "border-foreground bg-foreground" : "border-dashed border-foreground")} />{i < stops.length - 1 && <span aria-hidden className="w-0.5 flex-1 bg-border" />}</span>
          <span className="min-w-0 pb-3"><span className="block break-words font-semibold text-foreground">{s.km} {unit}, {s.place}</span><span className="text-muted-foreground">{s.kind === "meal" ? "Meal stop" : "Water refill"}{s.note ? `, ${s.note}` : ""}</span></span>
        </li>
      ))}
    </ol>
  </div>
));
WalkStopRow.displayName = "WalkStopRow";

export { WalkStopRow };
