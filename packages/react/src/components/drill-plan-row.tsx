"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon, CheckIcon } from "../lib/icons";

export interface DrillPlanItem {
  name: string;
  minutes: number;
  gear: string;
}

/** Tonight's training drills, ticked off one by one. */
export interface DrillPlanRowProps extends React.HTMLAttributes<HTMLDivElement> {
  session?: string;
  drills?: DrillPlanItem[];
}

const DEFAULT_DRILLS: DrillPlanItem[] = [
  { name: "Rondo 4v2", minutes: 10, gear: "Bibs, cones" },
  { name: "First-touch gates", minutes: 15, gear: "Gates, balls" },
  { name: "Small-sided game", minutes: 20, gear: "Goals, bibs" },
];

export const DrillPlanRow = React.forwardRef<HTMLDivElement, DrillPlanRowProps>(
  function DrillPlanRow({ className, session = "Thursday training", drills = DEFAULT_DRILLS, ...props }, ref) {
    const [done, setDone] = React.useState(0);
    const finished = done >= drills.length;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">{session}</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {done}/{drills.length} done
          </span>
        </div>
        <ul className="mt-2 space-y-1.5">
          {drills.map((drill, i) => (
            <li
              key={drill.name}
              className={cn(
                "flex items-center justify-between rounded-md px-2 py-1.5 text-xs",
                i < done
                  ? "bg-success/10 text-success"
                  : i === done
                    ? "bg-muted text-foreground"
                    : "bg-muted/50 text-muted-foreground"
              )}
            >
              <span className="flex items-center gap-1.5">
                {i < done && <CheckIcon className="h-3 w-3" aria-hidden />}
                {drill.name}
              </span>
              <span className="flex items-center gap-1 tabular-nums">
                <ClockIcon className="h-3 w-3" aria-hidden />
                {drill.minutes}m, {drill.gear}
              </span>
            </li>
          ))}
        </ul>
        {!finished && (
          <button
            type="button"
            onClick={() => setDone((d) => d + 1)}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Complete "{drills[done].name}"
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {finished
            ? "Session complete. Well coached."
            : `Next up: ${drills[done].name}, ${drills[done].minutes} minutes.`}
        </p>
      </div>
    );
  }
);

export default DrillPlanRow;
