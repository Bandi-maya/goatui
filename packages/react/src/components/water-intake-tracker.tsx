"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface WaterIntakeTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Daily goal in ml. */
  goal: number;
  intake?: number;
  defaultIntake?: number;
  onIntakeChange?: (ml: number) => void;
  /** Quick-add amounts in ml. */
  amounts?: readonly number[];
}

/** Daily water intake with quick-add buttons, an undo and a reset. */
const WaterIntakeTracker = React.forwardRef<HTMLDivElement, WaterIntakeTrackerProps>(({ goal, intake, defaultIntake = 0, onIntakeChange, amounts = [150, 250, 500], className, ...props }, ref) => {
  const [ml, setMl] = useControllable(intake, defaultIntake, onIntakeChange);
  const history = React.useRef<number[]>([]);
  const add = (a: number) => {
    history.current.push(ml);
    setMl(ml + a);
  };
  const undo = () => {
    const prev = history.current.pop();
    if (prev !== undefined) setMl(prev);
  };
  const btn = cn("min-h-11 rounded-full border border-border px-4 text-sm font-semibold transition-transform active:scale-[0.96]", focusRing);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">Water</strong>
        <span role="status" className="text-sm tabular-nums">{ml} / {goal} ml{ml >= goal ? " · goal met" : ""}</span>
      </div>
      <Meter label="Water intake" value={ml} max={goal} className="mt-3 h-3" />
      <div className="mt-3 flex flex-wrap gap-2">
        {amounts.map((a) => (
          <button key={a} type="button" onClick={() => add(a)} className={btn}>+{a} ml</button>
        ))}
      </div>
      <div className="mt-2 flex gap-3 text-xs">
        <button type="button" onClick={undo} className={cn("min-h-11 text-muted-foreground underline-offset-2 hover:underline", focusRing)}>Undo</button>
        <button type="button" onClick={() => { history.current = []; setMl(0); }} className={cn("min-h-11 text-muted-foreground underline-offset-2 hover:underline", focusRing)}>Reset</button>
      </div>
    </div>
  );
});
WaterIntakeTracker.displayName = "WaterIntakeTracker";

export { WaterIntakeTracker };
