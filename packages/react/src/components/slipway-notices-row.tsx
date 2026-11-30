"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayNoticesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Notice counts by kind. */
  notices: SlipwayNotice[];
}

export interface SlipwayNotice {
  id: string;
  /** Kind as written. */
  label: string;
  /** Notices of the kind. */
  count: number;
}

/** A notice board row. A chip for each kind with its count, and a line in words (Notices 3 in all, Closed 1, Info 2). Counts are props from the desk, nothing is advised. */
const SlipwayNoticesRow = React.forwardRef<HTMLDivElement, SlipwayNoticesRowProps>(({ notices, className, ...props }, ref) => {
  const total = notices.reduce((a, n) => a + n.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{notices.map((n) => (<li key={n.id} className={cn("inline-flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", n.count > 0 ? "text-foreground" : "border-dashed text-foreground")}><span>{n.label}</span><span className="rounded-md bg-foreground px-1.5 tabular-nums text-card">{n.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Notices ${total} in all, ${notices.map((n) => `${n.label} ${n.count}`).join(", ")}`}</p>
    </div>
  );
});
SlipwayNoticesRow.displayName = "SlipwayNoticesRow";

export { SlipwayNoticesRow };
