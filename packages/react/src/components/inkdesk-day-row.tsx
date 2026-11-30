"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskDayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bookings still to come today. */
  toCome: number;
  /** Bookings done today. */
  done: number;
  /** Bookings where the client did not arrive. */
  noShow: number;
  /** Bookings cancelled today. */
  cancelled: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A day tally row. Four cells with a count and a word each (To come, Done, No show, Cancelled), solid for done, plain for to come and dashed for no show and cancelled, and a line that totals them (7 bookings, 3 done, 2 to come, 1 no show, 1 cancelled). Counts are props from the diary, nothing is judged. */
const InkdeskDayRow = React.forwardRef<HTMLDivElement, InkdeskDayRowProps>(({ toCome, done, noShow, cancelled, className, ...props }, ref) => {
  const total = toCome + done + noShow + cancelled;
  const cells = [["To come", toCome, "border-border"], ["Done", done, "border-foreground"], ["No show", noShow, "border-dashed border-border"], ["Cancelled", cancelled, "border-dashed border-border"]] as const;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {cells.map(([label, n, b]) => (
          <div key={label} className={cn("rounded-md border-2 bg-card p-2 text-center", b)}><span className="block text-lg font-semibold text-foreground">{n}</span><span className="block text-xs text-muted-foreground">{label}</span></div>))}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{`${plural(total, "booking")}, ${done} done, ${toCome} to come, ${noShow} no show, ${cancelled} cancelled`}</p>
    </div>
  );
});
InkdeskDayRow.displayName = "InkdeskDayRow";

export { InkdeskDayRow };
