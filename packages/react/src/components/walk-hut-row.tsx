"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HutNight {
  id: string;
  /** Night label, for example Night 1. */
  night: string;
  /** Hut or lodge name. */
  name: string;
  /** Height text, for example 1,850 m. */
  height?: string;
  /** Beds left. Zero reads Full. */
  bedsLeft: number;
  /** Whether your bed is reserved at the start. */
  reserved?: boolean;
}

export interface WalkHutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Nights on the route. */
  nights: HutNight[];
  /** Called with the night id and whether it is now reserved. */
  onReservedChange?: (id: string, reserved: boolean) => void;
}

/** A hut or lodge night row. Each night with the hut, its height and the beds left in words (6 beds left, Only 1 bed left, Full), and a Reserve bed toggle. Full huts cannot be newly reserved. A count of nights reserved. Huts and beds are props. */
const WalkHutRow = React.forwardRef<HTMLDivElement, WalkHutRowProps>(({ nights, onReservedChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(nights.map((n) => [n.id, !!n.reserved])));
  const count = nights.filter((n) => on[n.id]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", count === nights.length && nights.length > 0 ? "border-success" : "border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{count} of {nights.length} nights reserved</p>
      <ul className="flex flex-col gap-2">
        {nights.map((n) => { const r = !!on[n.id]; const full = n.bedsLeft <= 0 && !r; return (
          <li key={n.id} className="flex items-center justify-between gap-2">
            <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{n.night}, {n.name}{n.height ? `, ${n.height}` : ""}</span><span className="text-muted-foreground">{r ? "Bed reserved" : n.bedsLeft <= 0 ? "Full" : n.bedsLeft === 1 ? "Only 1 bed left" : `${n.bedsLeft} beds left`}</span></span>
            <button type="button" aria-pressed={r} disabled={full} onClick={() => { setOn((o) => ({ ...o, [n.id]: !r })); onReservedChange?.(n.id, !r); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{r ? "Release bed" : "Reserve bed"}</button>
          </li>); })}
      </ul>
    </div>
  );
});
WalkHutRow.displayName = "WalkHutRow";

export { WalkHutRow };
