"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskPagesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pages signed. */
  signed: number;
  /** Pages in the document set. */
  pages: number;
}


/** A pages signed row. Ten cells filled in step with the share of pages signed and a line in words (Signed 14 of 20 pages, 70%). The share is rounded. Counts are props from the desk, nothing is advised. */
const NotarydeskPagesRow = React.forwardRef<HTMLDivElement, NotarydeskPagesRowProps>(({ signed, pages, className, ...props }, ref) => {
  const pct = pages > 0 ? Math.min(100, Math.round((signed / pages) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Signed ${signed} of ${pages} pages, ${pct}%`}</p>
    </div>
  );
});
NotarydeskPagesRow.displayName = "NotarydeskPagesRow";

export { NotarydeskPagesRow };
