"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type IssueStage = "reported" | "in-progress" | "fixed";

export interface FacilityIssueRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  title: string;
  /** Place text such as Floor 2, kitchen. */
  place: string;
  stage: IssueStage;
  /** Age text, for example 2 days ago. */
  age?: string;
  /** People who also reported it. */
  alsoReported?: number;
  onMeToo?: () => void;
}

const STAGES: { id: IssueStage; label: string }[] = [{ id: "reported", label: "Reported" }, { id: "in-progress", label: "In progress" }, { id: "fixed", label: "Fixed" }];
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A facility issue. Title and place, a three step line for Reported, In progress and Fixed with the current step filled, the age, and a Me too button with the count of people who also reported it. */
const FacilityIssueRow = React.forwardRef<HTMLLIElement, FacilityIssueRowProps>(({ title, place, stage, age, alsoReported = 0, onMeToo, className, ...props }, ref) => {
  const at = STAGES.findIndex((s) => s.id === stage);
  return (
    <li ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{title}</p><p className="text-xs text-muted-foreground">{place}{age ? `, ${age}` : ""}</p></div>
        {onMeToo && <button type="button" onClick={onMeToo} aria-label={`Me too, ${alsoReported} also reported ${title}`} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-2.5 text-sm font-semibold text-foreground", focus)}>Me too <span className="tabular-nums">{alsoReported}</span></button>}
      </div>
      <ol className="mt-2 grid grid-cols-3 gap-1" aria-label="Progress">{STAGES.map((s, i) => (
        <li key={s.id} aria-current={i === at ? "step" : undefined} className="flex flex-col gap-1">
          <span aria-hidden className={cn("h-2 rounded-sm border border-foreground", i <= at ? "bg-foreground" : "bg-transparent")} />
          <span className={cn("text-xs", i === at ? "font-semibold text-foreground" : "text-muted-foreground")}>{s.label}{i === at ? " now" : ""}</span>
        </li>
      ))}</ol>
    </li>
  );
});
FacilityIssueRow.displayName = "FacilityIssueRow";

export { FacilityIssueRow };
