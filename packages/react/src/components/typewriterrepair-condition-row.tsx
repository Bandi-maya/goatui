"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairConditionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Areas of the machine with their condition. */
  areas: TypewriterrepairArea[];
}

export interface TypewriterrepairArea {
  id: string;
  /** Area as written, such as Platen. */
  label: string;
  /** Condition of the area. */
  state: "good" | "fair" | "poor";
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A condition row. A line for each area with three marks, filled to good, fair or poor, and the word, and a line in words (Condition 4 areas, 2 good, 1 fair, 1 poor). Conditions are props from the bench, display only, nothing is advised. */
const TypewriterrepairConditionRow = React.forwardRef<HTMLDivElement, TypewriterrepairConditionRowProps>(({ areas, className, ...props }, ref) => {
  const c = (s: TypewriterrepairArea["state"]) => areas.filter((a) => a.state === s).length;
  const lv = { good: 3, fair: 2, poor: 1 } as const;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{areas.map((a) => (<li key={a.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className="w-16 shrink-0">{a.label}</span><span className="flex gap-0.5">{[1, 2, 3].map((i) => (<span key={i} className={cn("h-3 w-5 rounded-sm border-2 border-foreground", i <= lv[a.state] ? "bg-foreground" : "bg-card")} />))}</span><span className="font-semibold">{a.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{areas.length === 0 ? "Condition none listed" : `Condition ${plural(areas.length, "area")}, ${c("good")} good, ${c("fair")} fair, ${c("poor")} poor`}</p>
    </div>
  );
});
TypewriterrepairConditionRow.displayName = "TypewriterrepairConditionRow";

export { TypewriterrepairConditionRow };
