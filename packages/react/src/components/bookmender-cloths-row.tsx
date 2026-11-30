"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderClothsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cloths with the count in stock. */
  cloths: BookmenderCloth[];
}

export interface BookmenderCloth {
  id: string;
  /** Cloth colour as written, such as Navy. */
  label: string;
  /** Metres in stock. */
  metres: number;
}

/** A binding cloth row. A hanging flag with a notched end for each cloth with its metres under it, the largest solid, and a line in words (Cloths 3 colours, 14 m, most Navy). Counts are props from the bench, display only, nothing is advised. */
const BookmenderClothsRow = React.forwardRef<HTMLDivElement, BookmenderClothsRowProps>(({ cloths, className, ...props }, ref) => {
  const total = cloths.reduce((a, x) => a + x.metres, 0);
  const top = Math.max(0, ...cloths.map((x) => x.metres));
  const most = cloths.find((x) => x.metres === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{cloths.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 28" className="w-5" style={{ height: `${Math.max(20, top ? (x.metres / top) * 40 : 20)}px` }} preserveAspectRatio="none" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 2h16v24l-8-5-8 5z" vectorEffect="non-scaling-stroke" /></svg><span>{x.metres} m</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cloths.length === 0 || !most || total === 0 ? "Cloths none in stock" : `Cloths ${cloths.length} ${cloths.length === 1 ? "colour" : "colours"}, ${total} ${total === 1 ? "m" : "m"}, most ${most.label}`}</p>
    </div>
  );
});
BookmenderClothsRow.displayName = "BookmenderClothsRow";

export { BookmenderClothsRow };
