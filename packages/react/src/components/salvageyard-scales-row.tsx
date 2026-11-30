"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardScalesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gross weight on the weighbridge. */
  gross: number;
  /** Tare weight of the empty vehicle. */
  tare: number;
  /** Unit shown after each weight. Defaults to kg. */
  unit?: string;
}


/** A weighbridge ticket row. Three cells for gross, tare and net with the net worked from the props, and a line in words (Scales gross 1200 kg, tare 400 kg, net 800 kg). Weights are props from the desk, nothing is advised. */
const SalvageyardScalesRow = React.forwardRef<HTMLDivElement, SalvageyardScalesRowProps>(({ gross, tare, unit = "kg", className, ...props }, ref) => {
  const net = gross - tare;
  const cell = (k: string, v: number, solid?: boolean) => (<div className={cn("flex-1 rounded-md border-2 border-foreground px-2 py-1 text-center", solid ? "bg-foreground text-card" : "text-foreground")}><p className="text-xs font-semibold">{k}</p><p className="text-sm font-bold tabular-nums">{v}</p></div>);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1.5">{cell("gross", gross)}<span className="text-sm font-bold text-foreground">-</span>{cell("tare", tare)}<span className="text-sm font-bold text-foreground">=</span>{cell("net", net, true)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{net < 0 ? `Scales tare above gross by ${-net} ${unit}` : `Scales gross ${gross} ${unit}, tare ${tare} ${unit}, net ${net} ${unit}`}</p>
    </div>
  );
});
SalvageyardScalesRow.displayName = "SalvageyardScalesRow";

export { SalvageyardScalesRow };
