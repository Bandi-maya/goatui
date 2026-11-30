"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateGalleysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Galley entries, each with its count. */
  galleys: BookplateGalley[];
}

export interface BookplateGalley {
  id: string;
  /** Galley type as written, such as Steel. */
  label: string;
  /** Galleys in stock. */
  stock: number;
}

/** A galleys row. A galley tray for each type with its count, the most solid, and a line in words (Galleys 3 types, 8 galleys, most Steel). Counts are props from the bench, display only, nothing is advised. */
const BookplateGalleysRow = React.forwardRef<HTMLDivElement, BookplateGalleysRowProps>(({galleys, className, ...props }, ref) => {
  const total = galleys.reduce((a, x) => a + x.stock, 0);
  const top = Math.max(0, ...galleys.map((x) => x.stock));
  const most = galleys.find((x) => x.stock === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{galleys.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 15 h16 M4 15 V8 M16 15 V8 M4 8 h3 M13 8 h3" /></svg><span>{x.stock}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{galleys.length === 0 || !most || total === 0 ? "Galleys none in stock" : `Galleys ${galleys.length} ${galleys.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "galley" : "galleys"}, most ${most.label}`}</p>
    </div>
  );
});
BookplateGalleysRow.displayName = "BookplateGalleysRow";

export { BookplateGalleysRow };
