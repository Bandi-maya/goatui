"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchDubbinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dubbin entries, each with its count. */
  dubbins: CobblerbenchDubbin[];
}

export interface CobblerbenchDubbin {
  id: string;
  /** Colour as written, such as Neutral. */
  label: string;
  /** Tins in stock. */
  tins: number;
}

/** A dubbins row. A tin for each colour with its count, the most solid, and a line in words (Dubbins 3 colours, 9 tins, most Neutral). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchDubbinsRow = React.forwardRef<HTMLDivElement, CobblerbenchDubbinsRowProps>(({dubbins, className, ...props }, ref) => {
  const total = dubbins.reduce((a, x) => a + x.tins, 0);
  const top = Math.max(0, ...dubbins.map((x) => x.tins));
  const most = dubbins.find((x) => x.tins === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{dubbins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M6 4h12v3H6zM5 7h14v13H5z" /></svg><span>{x.tins}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{dubbins.length === 0 || !most || total === 0 ? "Dubbins none in stock" : `Dubbins ${dubbins.length} ${dubbins.length === 1 ? "colour" : "colours"}, ${total} ${total === 1 ? "tin" : "tins"}, most ${most.label}`}</p>
    </div>
  );
});
CobblerbenchDubbinsRow.displayName = "CobblerbenchDubbinsRow";

export { CobblerbenchDubbinsRow };
