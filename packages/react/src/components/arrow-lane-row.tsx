"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowLane {
  id: string;
  /** Lane as written, for example 3. */
  label: string;
  /** Target distance of the lane in metres. */
  metres: number;
  /** True when the lane is free for the session. */
  free: boolean;
}

export interface ArrowLaneRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lanes on the range. */
  lanes: ArrowLane[];
  /** Session as written, for example Sat 19 Oct, 10:00. */
  when: string;
  /** Most lanes one booking can hold. */
  maxLanes?: number;
  /** Controlled ids of the chosen lanes. */
  chosen?: string[];
  /** Initial ids of the chosen lanes when uncontrolled. */
  defaultChosen?: string[];
  /** Called with the chosen ids when a lane is toggled. */
  onChosenChange?: (ids: string[]) => void;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A lane booking row. The session time and a grid of lanes, each a toggle with the lane number, its distance and Free, Taken or Chosen in words with a mark. Taken lanes are disabled and dashed, and free lanes switch off once the most one booking can hold is reached. A line gives the lanes chosen (2 lanes, 18 m and 30 m). Controlled or uncontrolled, lanes are props, nothing is booked. */
const ArrowLaneRow = React.forwardRef<HTMLDivElement, ArrowLaneRowProps>(({ lanes, when, maxLanes = 2, chosen, defaultChosen, onChosenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultChosen ?? []);
  const cur = chosen ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (chosen === undefined) setInner(next); onChosenChange?.(next); };
  const picked = lanes.filter((l) => cur.includes(l.id));
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-2 text-sm font-semibold text-foreground">{when}</p>
      <ul className="grid grid-cols-3 gap-2">
        {lanes.map((l) => { const on = cur.includes(l.id); const off = !l.free || (!on && cur.length >= maxLanes); return (
          <li key={l.id}>
            <button type="button" aria-pressed={on} disabled={off} onClick={() => flip(l.id)} className={cn("flex min-h-10 w-full flex-col items-center justify-center gap-0.5 rounded-md border-2 bg-card p-2 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", off && !on && "border-dashed")}>
              <span className="text-sm font-semibold text-foreground">Lane {l.label}</span>
              <span className="text-xs text-muted-foreground">{l.metres} m</span>
              <span className="inline-flex items-center gap-1 text-xs text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!l.free ? "Taken" : on ? "Chosen" : "Free"}</span>
            </button>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{picked.length === 0 ? "No lane chosen" : `${plural(picked.length, "lane")}, ${picked.map((l) => `${l.metres} m`).join(" and ")}`}</p>
    </div>
  );
});
ArrowLaneRow.displayName = "ArrowLaneRow";

export { ArrowLaneRow };
