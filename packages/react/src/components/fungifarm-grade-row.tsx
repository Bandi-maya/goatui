"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmGradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Punnet counts by size grade. */
  grades: FungifarmGrade[];
}

export interface FungifarmGrade {
  id: string;
  /** Grade as written. */
  label: string;
  /** Punnets in the grade. */
  punnets: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A punnet grades row. Upright columns sized by punnet count with the grade word under each, and a line in words (Grade Small 6, Medium 10, Large 4, 20 punnets). Counts are props from the desk, nothing is advised. */
const FungifarmGradeRow = React.forwardRef<HTMLDivElement, FungifarmGradeRowProps>(({ grades, className, ...props }, ref) => {
  const max = Math.max(1, ...grades.map((g) => g.punnets));
  const total = grades.reduce((a, g) => a + g.punnets, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2">{grades.map((g) => (<li key={g.id} className="flex flex-1 flex-col items-center gap-1"><span className="text-xs font-bold tabular-nums text-foreground">{g.punnets}</span><span className="w-full rounded-t-md border-2 border-foreground bg-foreground" style={{ height: `${Math.max(4, (g.punnets / max) * 56)}px` }} /><span className="text-xs font-semibold text-foreground">{g.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Grade ${grades.map((g) => `${g.label} ${g.punnets}`).join(", ")}, ${plural(total, "punnet")}`}</p>
    </div>
  );
});
FungifarmGradeRow.displayName = "FungifarmGradeRow";

export { FungifarmGradeRow };
