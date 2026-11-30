"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintBladesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Blade sizes with the blades in stock. */
  sizes: PawprintBlade[];
}

export interface PawprintBlade {
  id: string;
  /** Blade size as written, such as #10. */
  label: string;
  /** Blades in stock. */
  blades: number;
}

/** A clipper blades row. A comb of teeth for each blade size, one tooth for each blade in stock, with the size name under it, and a line in words (Blades 3 sizes, 12 blades, most #10). Counts are props from the shelf, display only, nothing is advised. */
const PawprintBladesRow = React.forwardRef<HTMLDivElement, PawprintBladesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.blades, 0);
  const top = Math.max(0, ...sizes.map((s) => s.blades));
  const most = sizes.find((s) => s.blades === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1"><span className="flex items-end gap-0.5">{Array.from({ length: Math.min(s.blades, 10) }, (_, i) => (<span key={i} className={cn("block h-6 w-1 rounded-sm border-2 border-foreground", s === most ? "bg-foreground" : "bg-card")} />))}</span><span className="block h-1 w-full rounded-sm bg-foreground" /><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most || total === 0 ? "Blades none in stock" : `Blades ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${total} ${total === 1 ? "blade" : "blades"}, most ${most.label}`}</p>
    </div>
  );
});
PawprintBladesRow.displayName = "PawprintBladesRow";

export { PawprintBladesRow };
