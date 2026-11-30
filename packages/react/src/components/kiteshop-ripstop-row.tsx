"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopRipstopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cloth colours with the metres on the roll. */
  rolls: KiteshopRoll[];
}

export interface KiteshopRoll {
  id: string;
  /** Colour as written, such as Red. */
  label: string;
  /** Metres left on the roll. */
  metres: number;
}

/** A ripstop cloth row. A line for each colour with a roll end and a bar following the metres, the colour named in words, and a line in words (Ripstop 3 colours, 85 m, most Red). Metres are props from the counter, display only, nothing is advised. */
const KiteshopRipstopRow = React.forwardRef<HTMLDivElement, KiteshopRipstopRowProps>(({ rolls, className, ...props }, ref) => {
  const total = rolls.reduce((a, r) => a + r.metres, 0);
  const top = Math.max(0, ...rolls.map((r) => r.metres));
  const most = rolls.find((r) => r.metres === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{rolls.map((r) => (<li key={r.id} className="flex items-center gap-2"><span className="w-14 shrink-0">{r.label}</span><span className="block h-4 w-4 shrink-0 rounded-full border-2 border-foreground bg-card" /><span className={cn("block h-3 rounded-sm border-2 border-foreground", r === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(6, top ? (r.metres / top) * 45 : 6)}%` }} /><span className="ml-auto whitespace-nowrap">{r.metres} m</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{rolls.length === 0 || !most || total === 0 ? "Ripstop none in stock" : `Ripstop ${rolls.length} ${rolls.length === 1 ? "colour" : "colours"}, ${total} m, most ${most.label}`}</p>
    </div>
  );
});
KiteshopRipstopRow.displayName = "KiteshopRipstopRow";

export { KiteshopRipstopRow };
