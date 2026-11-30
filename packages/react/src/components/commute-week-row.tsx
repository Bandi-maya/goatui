"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DayPlan = "office" | "home" | "off";

export interface CommuteWeekRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  days?: readonly string[];
  plan?: readonly DayPlan[];
  defaultPlan?: readonly DayPlan[];
  onPlanChange?: (plan: DayPlan[]) => void;
  /** Leave-by time for office days, as text. */
  leaveBy?: string;
}

const ORDER: DayPlan[] = ["office", "home", "off"];
const WORD: Record<DayPlan, string> = { office: "Office", home: "Home", off: "Off" };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** A week of commute choices. Each day is a button that cycles Office, Home and Off, the plan is written under the day with a mark, and the header counts office days and gives the leave-by time. */
const CommuteWeekRow = React.forwardRef<HTMLDivElement, CommuteWeekRowProps>(({ days = DAYS, plan, defaultPlan, onPlanChange, leaveBy, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly DayPlan[]>(defaultPlan ?? days.map(() => "home" as DayPlan)), cur = plan ?? inner, office = cur.filter((p) => p === "office").length;
  const next = (i: number) => { const n = [...cur]; n[i] = ORDER[(ORDER.indexOf(cur[i] ?? "home") + 1) % 3]; setInner(n); onPlanChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">This week</p><p className="text-xs text-muted-foreground" aria-live="polite">{office} office day{office === 1 ? "" : "s"}{leaveBy && office > 0 ? `, leave by ${leaveBy}` : ""}</p></div>
      <ul className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((d, i) => {
          const p = cur[i] ?? "home";
          return (
            <li key={d}>
              <button type="button" onClick={() => next(i)} aria-label={`${d}: ${WORD[p]}. Press to change.`} className={cn("flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-md border-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", p === "office" ? "border-foreground bg-foreground text-background" : p === "home" ? "border-foreground text-foreground" : "border-dashed border-border text-muted-foreground")}>
                <span>{d}</span>
                <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{p === "office" ? <path d="M4 17V4h8v13M12 8h4v9M2.5 17h15M7 7.5h2M7 11h2" /> : p === "home" ? <path d="M3 10l7-6 7 6M5 9v8h10V9" /> : <path d="M5 10h10" />}</svg>
                <span className="font-normal">{WORD[p]}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
CommuteWeekRow.displayName = "CommuteWeekRow";

export { CommuteWeekRow };
