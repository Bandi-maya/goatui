"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopTubesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Poster tube lengths in centimetres with the tubes in stock. */
  lengths: MapshopTube[];
}

export interface MapshopTube {
  id: string;
  /** Length in centimetres. */
  cm: number;
  /** Tubes in stock. */
  tubes: number;
}

/** A poster tubes row. A capsule for each length drawn as long as the length with the count at its end, and a line in words (Tubes 3 lengths, 40 tubes, longest 90 cm). Lengths are props in centimetres, display only, nothing is advised. */
const MapshopTubesRow = React.forwardRef<HTMLDivElement, MapshopTubesRowProps>(({ lengths, className, ...props }, ref) => {
  const total = lengths.reduce((a, l) => a + l.tubes, 0);
  const long = Math.max(0, ...lengths.map((l) => l.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{lengths.map((l) => (<li key={l.id} className="flex items-center gap-2"><span className="w-12 shrink-0">{`${l.cm} cm`}</span><span className="flex flex-1"><span className={cn("block h-4 rounded-full border-2 border-foreground", l.tubes > 0 ? "bg-foreground" : "bg-card")} style={{ width: `${long === 0 ? 0 : (l.cm / long) * 100}%` }} /></span><span className="w-8 shrink-0 text-right">{l.tubes > 0 ? l.tubes : "out"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{lengths.length === 0 || long === 0 ? "Tubes none listed" : `Tubes ${lengths.length} ${lengths.length === 1 ? "length" : "lengths"}, ${total} ${total === 1 ? "tube" : "tubes"}, longest ${long} cm`}</p>
    </div>
  );
});
MapshopTubesRow.displayName = "MapshopTubesRow";

export { MapshopTubesRow };
