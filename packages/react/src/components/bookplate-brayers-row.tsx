"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateBrayersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Brayer entries, each with its count. */
  brayers: BookplateBrayer[];
}

export interface BookplateBrayer {
  id: string;
  /** Brayer type as written, such as Gelatin. */
  label: string;
  /** Brayers in stock. */
  stock: number;
}

/** A brayers row. A brayer for each type with its count, the most solid, and a line in words (Brayers 3 types, 7 brayers, most Gelatin). Counts are props from the bench, display only, nothing is advised. */
const BookplateBrayersRow = React.forwardRef<HTMLDivElement, BookplateBrayersRowProps>(({brayers, className, ...props }, ref) => {
  const total = brayers.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...brayers.map((x) => x.stock));
  const most = brayers.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{brayers.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="2.5" y="4" width="12" height="5" rx="2.5" /><path d="M14.5 6.5 H18 V15" fill="none" strokeLinecap="round" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{brayers.length === 0 || !most || total === 0 ? "Brayers none in stock" : `Brayers ${brayers.length} ${brayers.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "brayer" : "brayers"}, most ${most.label}`}</p>
    </div>
  );
});
BookplateBrayersRow.displayName = "BookplateBrayersRow";

export { BookplateBrayersRow };
