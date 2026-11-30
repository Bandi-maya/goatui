"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayRegisterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boats on the register. */
  boats: SlipwayBoat[];
}

export interface SlipwayBoat {
  id: string;
  /** Boat name as written. */
  label: string;
  /** Sail number as written. */
  sail: string;
  /** State as written, such as ashore or afloat. */
  state: string;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A boat register row. One line for each boat with the name, a sail number chip and the state as a word, and a line in words (Register 3 boats, first Wren sail 142). States are props from the desk, nothing is advised. */
const SlipwayRegisterRow = React.forwardRef<HTMLDivElement, SlipwayRegisterRowProps>(({ boats, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ul aria-hidden className="flex flex-col gap-1">{boats.map((b) => (<li key={b.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold text-foreground"><span className="flex-1 font-bold">{b.label}</span><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{b.sail}</span><span className="w-14 text-right">{b.state}</span></li>))}</ul>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{boats.length === 0 ? "Register none" : `Register ${plural(boats.length, "boat")}, first ${boats[0].label} sail ${boats[0].sail}`}</p>
  </div>
));
SlipwayRegisterRow.displayName = "SlipwayRegisterRow";

export { SlipwayRegisterRow };
