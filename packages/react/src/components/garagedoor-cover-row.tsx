"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorCoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Years of cover on parts. */
  parts: number;
  /** Years of cover on labour. */
  labour: number;
}


/** A cover years row. Two bars sized by the years, one for parts and one for labour, with the years at the right, and a line in words (Cover parts 5 yr, labour 2 yr). Years are props from the desk, nothing is advised. */
const GaragedoorCoverRow = React.forwardRef<HTMLDivElement, GaragedoorCoverRowProps>(({ parts, labour, className, ...props }, ref) => {
  const top = Math.max(1, parts, labour);
  const rows = [{ k: "parts", n: parts }, { k: "labour", n: labour }];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{rows.map((r) => (<li key={r.k} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0">{r.k}</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(r.n / top) * 60}%` }} /><span className="ml-auto">{`${r.n} yr`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cover parts ${parts} yr, labour ${labour} yr`}</p>
    </div>
  );
});
GaragedoorCoverRow.displayName = "GaragedoorCoverRow";

export { GaragedoorCoverRow };
