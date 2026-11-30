"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymSettersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Setters on shift with start and end hours. */
  setters: BouldergymSetter[];
  /** First hour on the line. Defaults to 7. */
  opens?: number;
  /** Last hour on the line. Defaults to 21. */
  closes?: number;
}

export interface BouldergymSetter {
  id: string;
  /** Setter as written. */
  label: string;
  /** Hour the shift starts. */
  start: number;
  /** Hour the shift ends. */
  end: number;
}

/** A setters shifts row. A bar on a day line for each setter from their start to their end hour with the name beside it, and a line in words (Setters 3 on shift, 8:00 to 16:00). Hours are props from the desk, nothing is advised. */
const BouldergymSettersRow = React.forwardRef<HTMLDivElement, BouldergymSettersRowProps>(({ setters, opens = 7, closes = 21, className, ...props }, ref) => {
  const span = Math.max(1, closes - opens);
  const pct = (h: number) => `${Math.min(100, Math.max(0, ((h - opens) / span) * 100))}%`;
  const first = Math.min(...setters.map((s) => s.start));
  const last = Math.max(...setters.map((s) => s.end));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <ul className="flex flex-col gap-1 border-b-2 border-foreground pb-1">{setters.map((s) => (<li key={s.id} className="relative h-5"><span className="absolute top-0 flex h-5 items-center rounded-md border-2 border-foreground bg-foreground px-1 text-background" style={{ left: pct(s.start), width: `calc(${pct(s.end)} - ${pct(s.start)})` }}>{s.label}</span></li>))}</ul>
        <div className="mt-0.5 flex justify-between"><span>{`${opens}:00`}</span><span>{`${closes}:00`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{setters.length === 0 ? "Setters none on shift" : `Setters ${setters.length} on shift, ${first}:00 to ${last}:00`}</p>
    </div>
  );
});
BouldergymSettersRow.displayName = "BouldergymSettersRow";

export { BouldergymSettersRow };
