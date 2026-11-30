"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleMixRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Project kinds on the table with a count each. */
  kinds: KnitcircleProject[];
}

export interface KnitcircleProject {
  id: string;
  /** Kind as written, such as Socks. */
  label: string;
  /** Projects of this kind. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A project mix row. One bar cut into a segment for each kind, alternating solid and outline, with a legend under it giving each kind and count, and a line in words (Mix 4 kinds, 21 projects, most Socks). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleMixRow = React.forwardRef<HTMLDivElement, KnitcircleMixRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  const top = Math.max(0, ...kinds.map((k) => k.count));
  const most = kinds.find((k) => k.count === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">{kinds.map((k, i) => (<span key={k.id} className={cn("block h-full border-r-2 border-foreground last:border-r-0", i % 2 === 0 ? "bg-foreground" : "bg-card")} style={{ width: `${total === 0 ? 0 : (k.count / total) * 100}%` }} />))}</div>
        <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">{kinds.map((k) => (<li key={k.id}>{`${k.label} ${k.count}`}</li>))}</ul>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Mix none on the table" : `Mix ${plural(kinds.length, "kind")}, ${plural(total, "project")}, most ${most.label}`}</p>
    </div>
  );
});
KnitcircleMixRow.displayName = "KnitcircleMixRow";

export { KnitcircleMixRow };
