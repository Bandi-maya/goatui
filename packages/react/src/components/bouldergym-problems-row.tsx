"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymProblemsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Problems up in each wall section. */
  sections: BouldergymUp[];
}

export interface BouldergymUp {
  id: string;
  /** Section as written. */
  label: string;
  /** Problems up. */
  problems: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A problems up row. A column for each wall section sized by its problems with the count over it and the busiest section solid, and a line in words (Problems 38 across 4 sections, most North). Counts are props from the desk, nothing is advised. */
const BouldergymProblemsRow = React.forwardRef<HTMLDivElement, BouldergymProblemsRowProps>(({ sections, className, ...props }, ref) => {
  const top = Math.max(1, ...sections.map((s) => s.problems));
  const total = sections.reduce((a, s) => a + s.problems, 0);
  const most = sections.find((s) => s.problems === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{sections.map((s) => (<li key={s.id} className="flex flex-1 flex-col items-center gap-1"><span>{s.problems}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", s === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (s.problems / top) * 100)}%` }} /></span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sections.length === 0 || !most ? "Problems none up" : `Problems ${total} across ${plural(sections.length, "section")}, most ${most.label}`}</p>
    </div>
  );
});
BouldergymProblemsRow.displayName = "BouldergymProblemsRow";

export { BouldergymProblemsRow };
