"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardTilesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boxes of tiles in the lot. */
  boxes: number;
  /** Area in square metres covered by one box. */
  perBox: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A tile boxes row. A grid of box squares up to twenty, and the total area worked from the props, and a line in words (Tiles 4 boxes, 6.0 m2 in all). Counts and area are props from the desk, nothing is advised. */
const SalvageyardTilesRow = React.forwardRef<HTMLDivElement, SalvageyardTilesRowProps>(({ boxes, perBox, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="grid w-40 grid-cols-5 gap-0.5">{Array.from({ length: Math.min(boxes, 20) }, (_, i) => (<span key={i} className="grid aspect-square grid-cols-2 gap-px rounded-md border-2 border-foreground p-0.5">{[0, 1, 2, 3].map((k) => (<span key={k} className={k % 3 === 0 ? "bg-foreground" : "bg-border"} />))}</span>))}</div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tiles ${plural(boxes, "box").replace(/boxs/, "boxes")}, ${(boxes * perBox).toFixed(1)} m2 in all`}</p>
  </div>
));
SalvageyardTilesRow.displayName = "SalvageyardTilesRow";

export { SalvageyardTilesRow };
