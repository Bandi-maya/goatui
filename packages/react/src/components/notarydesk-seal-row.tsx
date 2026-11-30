"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskSealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Documents with a seal applied. */
  sealed: number;
  /** Documents on the table. */
  docs: number;
}


/** A seals applied row. Ten stamp shaped cells with a notch, filled in step with the share of documents sealed and a line in words (Sealed 3 of 4 documents, 75%). The share is rounded. Counts are props from the desk, nothing is advised. */
const NotarydeskSealRow = React.forwardRef<HTMLDivElement, NotarydeskSealRowProps>(({ sealed, docs, className, ...props }, ref) => {
  const pct = docs > 0 ? Math.min(100, Math.round((sealed / docs) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < n ? "border-b-8 bg-card" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sealed ${sealed} of ${docs} documents, ${pct}%`}</p>
    </div>
  );
});
NotarydeskSealRow.displayName = "NotarydeskSealRow";

export { NotarydeskSealRow };
