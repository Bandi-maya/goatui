"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkHanksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hemp origins with the hanks in store. */
  origins: RopewalkOrigin[];
}

export interface RopewalkOrigin {
  id: string;
  /** Origin as written, such as Italian. */
  label: string;
  /** Hanks in store. */
  hanks: number;
}

/** A hemp hanks row. An upright stem for each origin topped with a ring and the count, the fullest solid, and a line in words (Hanks 3 origins, 40 hanks, most Italian). Counts are props from the yard, display only, nothing is advised. */
const RopewalkHanksRow = React.forwardRef<HTMLDivElement, RopewalkHanksRowProps>(({ origins, className, ...props }, ref) => {
  const total = origins.reduce((a, o) => a + o.hanks, 0);
  const top = Math.max(0, ...origins.map((o) => o.hanks));
  const most = origins.find((o) => o.hanks === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">{origins.map((o) => (<li key={o.id} className="flex flex-1 flex-col items-center"><span>{o.hanks}</span><span className="flex h-14 flex-col items-center justify-end"><span className={cn("block h-3 w-3 shrink-0 rounded-full border-2 border-foreground", o === most ? "bg-foreground" : "bg-card")} /><span className="block w-0.5 bg-foreground" style={{ height: `${top === 0 ? 0 : Math.max(4, (o.hanks / top) * 40)}px` }} /></span><span className="mt-1 truncate">{o.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{origins.length === 0 || !most || total === 0 ? "Hanks none in store" : `Hanks ${origins.length} ${origins.length === 1 ? "origin" : "origins"}, ${total} ${total === 1 ? "hank" : "hanks"}, most ${most.label}`}</p>
    </div>
  );
});
RopewalkHanksRow.displayName = "RopewalkHanksRow";

export { RopewalkHanksRow };
