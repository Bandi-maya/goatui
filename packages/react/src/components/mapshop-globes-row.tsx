"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopGlobesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Globe diameters in centimetres with the globes in stock. */
  sizes: MapshopGlobe[];
}

export interface MapshopGlobe {
  id: string;
  /** Diameter in centimetres. */
  cm: number;
  /** Globes in stock. */
  globes: number;
}

/** A globes row. A circle for each diameter drawn in step with the size with the count in it and the diameter under it, and a line in words (Globes 3 sizes, 11 globes, largest 40 cm). Sizes are props in centimetres, display only, nothing is advised. */
const MapshopGlobesRow = React.forwardRef<HTMLDivElement, MapshopGlobesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.globes, 0);
  const big = Math.max(0, ...sizes.map((s) => s.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((s) => { const d = big === 0 ? 28 : 28 + (s.cm / big) * 28; return (<li key={s.id} className="flex flex-col items-center gap-1"><span className={cn("flex items-center justify-center rounded-full border-2 border-foreground", s.globes > 0 ? "bg-foreground text-background" : "bg-card")} style={{ width: `${d}px`, height: `${d}px` }}>{s.globes}</span><span>{`${s.cm} cm`}</span></li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || big === 0 ? "Globes none listed" : `Globes ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "globe" : "globes"}, largest ${big} cm`}</p>
    </div>
  );
});
MapshopGlobesRow.displayName = "MapshopGlobesRow";

export { MapshopGlobesRow };
