"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomRampRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Firing ramp stages in order. */
  stages: KilnroomStage[];
  /** Unit shown after each temperature. Defaults to C. */
  unit?: string;
}

export interface KilnroomStage {
  id: string;
  /** Degrees gained each hour. */
  rate: number;
  /** Temperature the stage climbs to. */
  target: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A firing ramp row. A numbered line for each stage with the rate per hour and the target temperature, and a line in words (Ramp 3 stages, final target 1240 C). Rates and targets are props from the desk, nothing is advised. */
const KilnroomRampRow = React.forwardRef<HTMLDivElement, KilnroomRampRowProps>(({ stages, unit = "C", className, ...props }, ref) => {
  const last = stages[stages.length - 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1">{stages.map((s, i) => (<li key={s.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold tabular-nums text-foreground"><span className="rounded-md bg-foreground px-1.5 font-bold text-card">{i + 1}</span><span className="flex-1">{`${s.rate} ${unit}/h`}</span><span aria-hidden>to</span><span className="w-16 text-right font-bold">{`${s.target} ${unit}`}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!last ? "Ramp no stages" : `Ramp ${plural(stages.length, "stage")}, final target ${last.target} ${unit}`}</p>
    </div>
  );
});
KilnroomRampRow.displayName = "KilnroomRampRow";

export { KilnroomRampRow };
