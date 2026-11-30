"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampRoamRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts of the day with their minutes. */
  stints: DaycampStint[];
}

export interface DaycampStint {
  id: string;
  /** Part as written, for example Play. */
  label: string;
  /** Minutes spent. */
  min: number;
}

/** A day mix row. A bar split into parts sized by their minutes, each labelled, and a line in words (Play 90, Walk 30, Rest 60 min, 180 min in all). Minutes are props from the desk, nothing is advised. */
const DaycampRoamRow = React.forwardRef<HTMLDivElement, DaycampRoamRowProps>(({ stints, className, ...props }, ref) => {
  const total = stints.reduce((a, s) => a + s.min, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card">{stints.map((s, i) => (<span key={s.id} className={cn("h-full border-r-2 border-card", i % 2 === 0 ? "bg-foreground" : "bg-muted")} style={{ width: `${total ? (s.min / total) * 100 : 0}%` }} />))}</div>
      <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">{stints.map((s) => (<span key={s.id}>{`${s.label} ${s.min}`}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${stints.map((s) => `${s.label} ${s.min}`).join(", ")} min, ${total} min in all`}</p>
    </div>
  );
});
DaycampRoamRow.displayName = "DaycampRoamRow";

export { DaycampRoamRow };
