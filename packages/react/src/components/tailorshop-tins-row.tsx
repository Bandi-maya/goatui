"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopTinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tins entries, each with its count. */
  tins: TailorshopTin[];
}

export interface TailorshopTin {
  id: string;
  /** Button size in millimetres. */
  mm: number;
  /** Tins in stock. */
  tins: number;
}

/** A button tins row. A round tin for each button size drawn bigger for a bigger size with the millimetres and count under it, and a line in words (Tins 3 sizes, 9 tins, biggest 25 mm). Counts are props from the bench, display only, nothing is advised. */
const TailorshopTinsRow = React.forwardRef<HTMLDivElement, TailorshopTinsRowProps>(({ tins, className, ...props }, ref) => {
  const total = tins.reduce((a, x) => a + x.tins, 0);
  const top = Math.max(0, ...tins.map((x) => x.mm));
  const most = tins.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{tins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" style={{ width: `${Math.max(14, top ? (x.mm / top) * 30 : 14)}px`, height: `${Math.max(14, top ? (x.mm / top) * 30 : 14)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 12a8 8 0 1016 0a8 8 0 10-16 0z" /></svg><span>{x.tins}</span><span>{x.mm}{" mm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tins.length === 0 || !most || total === 0 ? "Tins none in stock" : `Tins ${tins.length} ${tins.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "tin" : "tins"}, biggest ${most.mm} mm`}</p>
    </div>
  );
});
TailorshopTinsRow.displayName = "TailorshopTinsRow";

export { TailorshopTinsRow };
