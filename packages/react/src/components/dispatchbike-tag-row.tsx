"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parcel width, height and depth in centimetres. */
  parcel: [number, number, number];
  /** Bag width, height and depth in centimetres. */
  bag: [number, number, number];
}

const AX = ["width", "height", "depth"];

/** A parcel fit row. Two nested boxes, the parcel inside the bag outline, and a line in words (Parcel 30 x 25 x 20 cm, fits the 45 x 35 x 25 cm bag, or Parcel 50 x 25 x 20 cm, over the bag on width). Sizes are props from the desk, nothing is advised. */
const DispatchbikeTagRow = React.forwardRef<HTMLDivElement, DispatchbikeTagRowProps>(({ parcel, bag, className, ...props }, ref) => {
  const over = parcel.map((p, i) => (p > bag[i] ? AX[i] : "")).filter(Boolean);
  const ok = over.length === 0;
  const w = Math.max(parcel[0], bag[0], 1);
  const h = Math.max(parcel[1], bag[1], 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", ok ? "border-border" : "border-destructive", className)} {...props}>
      <div aria-hidden className="relative h-20 w-32"><span className="absolute bottom-0 left-0 rounded-md border-2 border-foreground bg-card" style={{ width: `${(bag[0] / w) * 100}%`, height: `${(bag[1] / h) * 100}%` }} /><span className={cn("absolute bottom-0 left-0 rounded-md border-2 border-foreground bg-muted", !ok && "border-dashed")} style={{ width: `${(parcel[0] / w) * 100}%`, height: `${(parcel[1] / h) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{ok ? `Parcel ${parcel.join(" x ")} cm, fits the ${bag.join(" x ")} cm bag` : `Parcel ${parcel.join(" x ")} cm, over the bag on ${over.join(" and ")}`}</p>
    </div>
  );
});
DispatchbikeTagRow.displayName = "DispatchbikeTagRow";

export { DispatchbikeTagRow };
