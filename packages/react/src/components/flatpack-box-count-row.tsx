"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlatpackBox {
  name: string;
  /** Weight in the unit given. */
  weight?: number;
}

export interface FlatpackBoxCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Product name. */
  product: string;
  /** Boxes in the delivery. */
  boxes: FlatpackBox[];
  /** Boxes received so far. Hides the received line when omitted. */
  received?: number;
  /** Weight unit text. Defaults to kg. */
  unit?: string;
}

/** A flat pack box count row. Product, the box count in words (3 boxes), each box with its weight, and an optional received line (Received 2 of 3, All received) with a frame from the primary and success tokens. */
const FlatpackBoxCountRow = React.forwardRef<HTMLDivElement, FlatpackBoxCountRowProps>(({ product, boxes, received, unit = "kg", className, ...props }, ref) => {
  const all = received !== undefined && received >= boxes.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", all ? "border-success" : received !== undefined ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{product}</p><p className="text-xs font-semibold text-foreground">{boxes.length} {boxes.length === 1 ? "box" : "boxes"}</p></div>
      <ol className="mt-1.5 flex flex-col gap-0.5">
        {boxes.map((b, i) => <li key={`${b.name}-${i}`} className="flex flex-wrap justify-between gap-x-3 text-xs"><span className="text-muted-foreground">Box {i + 1} of {boxes.length}, {b.name}</span>{b.weight !== undefined && <span className="font-semibold text-foreground">{b.weight} {unit}</span>}</li>)}
      </ol>
      {received !== undefined && <p role="status" className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{all && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{all ? "All received" : `Received ${received} of ${boxes.length}`}</p>}
    </div>
  );
});
FlatpackBoxCountRow.displayName = "FlatpackBoxCountRow";

export { FlatpackBoxCountRow };
