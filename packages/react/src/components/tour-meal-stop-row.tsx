"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TourStopKind = "lunch" | "snack" | "rest";

export interface TourMealStop {
  id: string;
  /** Time text. */
  time: string;
  /** Place text. */
  place: string;
  kind: TourStopKind;
  /** Whether the tour pays for it. */
  included?: boolean;
}

export interface TourMealStopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops for the day in order. */
  stops: TourMealStop[];
}

const KW: Record<TourStopKind, string> = { lunch: "Lunch", snack: "Snack", rest: "Rest stop" };

/** A meal and rest stop row. The day's stops in order with time, place and the kind in words (Lunch, Snack, Rest stop), and Included or Pay yourself for meals. Rest stops show a dashed marker, meals a solid one. Stops are props. */
const TourMealStopRow = React.forwardRef<HTMLDivElement, TourMealStopRowProps>(({ stops, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol className="flex flex-col gap-2">
      {stops.map((s) => (
        <li key={s.id} className="flex items-start gap-2 text-xs"><span aria-hidden className={cn("mt-0.5 h-4 w-4 shrink-0 rounded-md border-2", s.kind === "rest" ? "border-dashed border-border" : "border-foreground")} /><span className="min-w-0"><span className="block break-words font-semibold text-foreground">{s.time}, {s.place}</span><span className="text-muted-foreground">{KW[s.kind]}{s.kind !== "rest" ? (s.included ? ", Included" : ", Pay yourself") : ""}</span></span></li>
      ))}
    </ol>
  </div>
));
TourMealStopRow.displayName = "TourMealStopRow";

export { TourMealStopRow };
