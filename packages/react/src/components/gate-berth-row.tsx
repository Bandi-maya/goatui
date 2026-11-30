"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GateBerthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Port name. */
  port: string;
  /** Gate text. Omit while it has not been announced. */
  gate?: string;
  /** Berth text. Omit while it has not been announced. */
  berth?: string;
  /** Note from the operator. */
  note?: string;
}

/** A port gate and berth row. Port, gate and berth as large labelled values, and Not announced yet in words for any that are missing. A plain frame, the values are props and nothing is looked up. */
const GateBerthRow = React.forwardRef<HTMLDivElement, GateBerthRowProps>(({ port, gate, berth, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <p className="break-words text-sm font-semibold text-foreground">{port}</p>
    <dl className="mt-1.5 grid grid-cols-2 gap-3">
      <div><dt className="text-xs text-muted-foreground">Gate</dt><dd className={cn("font-semibold text-foreground", gate ? "text-base" : "text-sm")}>{gate ?? "Not announced yet"}</dd></div>
      <div><dt className="text-xs text-muted-foreground">Berth</dt><dd className={cn("font-semibold text-foreground", berth ? "text-base" : "text-sm")}>{berth ?? "Not announced yet"}</dd></div>
    </dl>
    {note && <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
GateBerthRow.displayName = "GateBerthRow";

export { GateBerthRow };
