"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopFormatsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Formats on the shelves with a count each. */
  formats: VinylshopFormat[];
}

export interface VinylshopFormat {
  id: string;
  /** Format as written, such as LP. */
  label: string;
  /** Records in this format. */
  count: number;
}

/** A formats mix row. One bar cut into a segment for each format, alternating solid and outline, with a legend under it giving each format and count, and a line in words (Formats 4, 120 records, most LP). Counts are props from the counter, display only, nothing is advised. */
const VinylshopFormatsRow = React.forwardRef<HTMLDivElement, VinylshopFormatsRowProps>(({ formats, className, ...props }, ref) => {
  const total = formats.reduce((a, f) => a + f.count, 0);
  const top = Math.max(0, ...formats.map((f) => f.count));
  const most = formats.find((f) => f.count === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">{formats.map((f, i) => (<span key={f.id} className={cn("block h-full border-r-2 border-foreground last:border-r-0", i % 2 === 0 ? "bg-foreground" : "bg-card")} style={{ width: `${total === 0 ? 0 : (f.count / total) * 100}%` }} />))}</div>
        <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">{formats.map((f) => (<li key={f.id}>{`${f.label} ${f.count}`}</li>))}</ul>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{formats.length === 0 || !most || total === 0 ? "Formats none on the shelves" : `Formats ${formats.length}, ${total} ${total === 1 ? "record" : "records"}, most ${most.label}`}</p>
    </div>
  );
});
VinylshopFormatsRow.displayName = "VinylshopFormatsRow";

export { VinylshopFormatsRow };
