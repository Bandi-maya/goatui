"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairLogsheetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Music log entries filed. */
  filed: number;
  /** Music log entries due. */
  due: number;
}


/** A music log row. A sheet with a ruled line for each entry up to ten, solid when filed and dashed when still due, and a line in words (Logsheet 14 of 20 entries filed, or Logsheet all 20 entries filed). Counts are props from the desk, nothing is advised. */
const StudioonairLogsheetRow = React.forwardRef<HTMLDivElement, StudioonairLogsheetRowProps>(({ filed, due, className, ...props }, ref) => {
  const f = Math.min(filed, due);
  const shown = Math.min(due, 10);
  const on = due > 0 ? Math.round((f / due) * shown) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-start gap-3 border-border", className)} {...props}>
      <div aria-hidden className="flex w-16 shrink-0 flex-col gap-1.5 rounded-md border-2 border-foreground p-1.5">{Array.from({ length: shown }, (_, i) => (<span key={i} className={cn("block h-0 border-t-2 border-foreground", i < on ? "" : "border-dashed")} />))}</div>
      <p role="status" className="self-end text-xs font-semibold text-foreground">{f >= due ? `Logsheet all ${due} entries filed` : `Logsheet ${f} of ${due} entries filed`}</p>
    </div>
  );
});
StudioonairLogsheetRow.displayName = "StudioonairLogsheetRow";

export { StudioonairLogsheetRow };
