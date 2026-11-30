"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderGluesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Glues with the count in stock. */
  kinds: BookmenderGlue[];
}

export interface BookmenderGlue {
  id: string;
  /** Glue as written, such as Wheat paste. */
  label: string;
  /** Tubes or pots in stock. */
  tubes: number;
}

/** A glues row. A tube for each glue kind with its height following the count and the largest solid, and a line in words (Glues 3 kinds, 12 tubes, most PVA). Counts are props from the bench, display only, nothing is advised. */
const BookmenderGluesRow = React.forwardRef<HTMLDivElement, BookmenderGluesRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, x) => a + x.tubes, 0);
  const top = Math.max(0, ...kinds.map((x) => x.tubes));
  const most = kinds.find((x) => x.tubes === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{kinds.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.tubes}</span><span className="flex flex-col items-center" style={{ height: `${Math.max(24, top ? (x.tubes / top) * 56 : 24)}px` }}><span className="block h-2 w-2 rounded-t-sm border-2 border-foreground bg-card" /><span className={cn("block w-6 flex-1 rounded-b-md border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} /></span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Glues none in stock" : `Glues ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "tube" : "tubes"}, most ${most.label}`}</p>
    </div>
  );
});
BookmenderGluesRow.displayName = "BookmenderGluesRow";

export { BookmenderGluesRow };
