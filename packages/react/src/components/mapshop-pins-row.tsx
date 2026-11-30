"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopPinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pin colour names with the pins in stock. */
  colours: MapshopPin[];
}

export interface MapshopPin {
  id: string;
  /** Colour as written, such as Red. */
  label: string;
  /** Pins in stock. */
  pins: number;
}

/** A map pins row. A line for each colour name with a pin mark for each pin in stock and the count, and a line in words (Pins 3 colours, 60 pins, most Red). Counts are props from the counter, display only, nothing is advised. */
const MapshopPinsRow = React.forwardRef<HTMLDivElement, MapshopPinsRowProps>(({ colours, className, ...props }, ref) => {
  const total = colours.reduce((a, c) => a + c.pins, 0);
  const top = Math.max(0, ...colours.map((c) => c.pins));
  const most = colours.find((c) => c.pins === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{colours.map((c) => (<li key={c.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0">{c.label}</span><span className="flex flex-1 flex-wrap items-end gap-1.5">{Array.from({ length: Math.min(c.pins, 12) }, (_, i) => (<span key={i} className="flex flex-col items-center"><span className="block h-2.5 w-2.5 rounded-full border-2 border-foreground bg-foreground" /><span className="block h-1.5 w-0.5 bg-foreground" /></span>))}</span><span className="shrink-0">{c.pins}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{colours.length === 0 || !most || total === 0 ? "Pins none in stock" : `Pins ${colours.length} ${colours.length === 1 ? "colour" : "colours"}, ${total} ${total === 1 ? "pin" : "pins"}, most ${most.label}`}</p>
    </div>
  );
});
MapshopPinsRow.displayName = "MapshopPinsRow";

export { MapshopPinsRow };
