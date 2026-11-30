"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopWasteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with the items binned. */
  days: TuckshopWasteDay[];
}

export interface TuckshopWasteDay {
  id: string;
  /** Day as written. */
  label: string;
  /** Items binned. */
  count: number;
}

/** A binned items row. A column of squares for each day, one square for each item binned up to eight, and a line in words (Waste 6 binned, most on Wed 3). Counts are props from the desk, nothing is advised. */
const TuckshopWasteRow = React.forwardRef<HTMLDivElement, TuckshopWasteRowProps>(({ days, className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.count, 0);
  const worst = days.reduce((a, d) => (d.count > a.count ? d : a), days[0] ?? { id: "", label: "", count: 0 });
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 border-b-4 border-foreground pb-1">{days.map((d) => (<li key={d.id} className="flex min-h-[4.5rem] flex-col-reverse items-center gap-0.5">{Array.from({ length: Math.min(d.count, 8) }, (_, i) => (<span key={i} className="block h-2 w-5 rounded-md border-2 border-foreground bg-foreground" />))}</li>))}</ul>
      <ul aria-hidden className="mt-1 flex justify-around gap-2 text-xs font-semibold text-muted-foreground">{days.map((d) => (<li key={d.id} className="tabular-nums">{`${d.label} ${d.count}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "Waste none binned" : `Waste ${total} binned, most on ${worst.label} ${worst.count}`}</p>
    </div>
  );
});
TuckshopWasteRow.displayName = "TuckshopWasteRow";

export { TuckshopWasteRow };
