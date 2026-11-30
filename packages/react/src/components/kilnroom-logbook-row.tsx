"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomLogbookRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Past firings, oldest first. */
  firings: KilnroomFiring[];
}

export interface KilnroomFiring {
  id: string;
  /** Date as written. */
  label: string;
  /** Cone as written. */
  cone: string;
  /** Hours the firing ran. */
  hours: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A firing logbook row. A small table with the date, the cone and the hours for each past firing, and a line in words (Logbook 3 firings, last cone 6, 11 h). Entries are props from the desk, nothing is advised. */
const KilnroomLogbookRow = React.forwardRef<HTMLDivElement, KilnroomLogbookRowProps>(({ firings, className, ...props }, ref) => {
  const last = firings[firings.length - 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <table aria-hidden className="w-full text-xs font-semibold text-foreground"><thead><tr className="border-b-2 border-foreground text-left"><th className="py-1">Date</th><th>Cone</th><th className="text-right">Hours</th></tr></thead><tbody>{firings.map((f) => (<tr key={f.id} className="border-b-2 border-border last:border-b-0"><td className="py-1">{f.label}</td><td>{f.cone}</td><td className="text-right tabular-nums">{f.hours}</td></tr>))}</tbody></table>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!last ? "Logbook no firings" : `Logbook ${plural(firings.length, "firing")}, last cone ${last.cone}, ${last.hours} h`}</p>
    </div>
  );
});
KilnroomLogbookRow.displayName = "KilnroomLogbookRow";

export { KilnroomLogbookRow };
