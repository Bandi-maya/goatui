"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopLengthsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lengths entries, each with its count. */
  lengths: TailorshopLength[];
}

export interface TailorshopLength {
  id: string;
  /** Zip length in centimetres. */
  cm: number;
  /** Zips in stock. */
  zips: number;
}

/** A zip lengths row. A zip mark for each length drawn bigger for a longer zip with the centimetres and count under it, and a line in words (Lengths 3 lengths, 12 zips, longest 60 cm). Counts are props from the bench, display only, nothing is advised. */
const TailorshopLengthsRow = React.forwardRef<HTMLDivElement, TailorshopLengthsRowProps>(({ lengths, className, ...props }, ref) => {
  const total = lengths.reduce((a, x) => a + x.zips, 0);
  const top = Math.max(0, ...lengths.map((x) => x.cm));
  const most = lengths.find((x) => x.cm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{lengths.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" preserveAspectRatio="none" style={{ width: "18px", height: `${Math.max(16, top ? (x.cm / top) * 44 : 16)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3v18M9 6h6M9 10h6M9 14h6" /></svg><span>{x.zips}</span><span>{x.cm}{" cm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{lengths.length === 0 || !most || total === 0 ? "Lengths none in stock" : `Lengths ${lengths.length} ${lengths.length === 1 ? "length" : "lengths"}, ${total} ${total === 1 ? "zip" : "zips"}, longest ${most.cm} cm`}</p>
    </div>
  );
});
TailorshopLengthsRow.displayName = "TailorshopLengthsRow";

export { TailorshopLengthsRow };
