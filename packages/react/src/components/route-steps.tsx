"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface RouteStep { id: string; instruction: string; /** Distance text, such as "300 m". */ distance: string; turn?: "left" | "right" | "straight" }

export interface RouteStepsProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "defaultValue"> {
  steps: RouteStep[];
  /** Controlled active step index. */
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number) => void;
  /** Total trip text shown under the list, such as "12 min, 4.2 km". */
  total?: string;
}

const turnIcon = { left: ChevronLeftIcon, right: ChevronRightIcon, straight: ChevronUpIcon };

/** Turn-by-turn directions. The active step is expanded and filled; finished steps are struck back to muted. Chevron glyphs show each turn. */
const RouteSteps = React.forwardRef<HTMLOListElement, RouteStepsProps>(({ steps, current, defaultCurrent = 0, onCurrentChange, total, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(current, defaultCurrent, onCurrentChange);
  return (
    <div className={cn("w-80 max-w-full", className)}>
      <ol ref={ref} className="m-0 flex list-none flex-col gap-1 p-0" {...props}>
        {steps.map((s, i) => {
          const Icon = turnIcon[s.turn ?? "straight"];
          return (
            <li key={s.id}>
              <button type="button" aria-current={i === cur ? "step" : undefined} onClick={() => setCur(i)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-full py-1 pl-1.5 pr-4 text-left transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === cur ? "bg-primary text-primary-foreground" : i < cur ? "text-muted-foreground [@media(hover:hover)]:hover:bg-muted" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>
                <span aria-hidden className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full", i === cur ? "bg-primary-foreground/15" : "bg-muted")}><Icon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1 text-sm">{s.instruction}</span>
                <span className="shrink-0 text-xs tabular-nums opacity-70">{s.distance}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {total && <p className="m-0 mt-2 pl-3 text-xs text-muted-foreground">{total}</p>}
    </div>
  );
});
RouteSteps.displayName = "RouteSteps";

export { RouteSteps };
