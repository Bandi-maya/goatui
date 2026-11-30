"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MolarChairState = "free" | "busy" | "cleaning";

export interface MolarChair {
  id: string;
  /** Chair or room as written. */
  name: string;
  /** Free, busy or cleaning. */
  state: MolarChairState;
  /** Time it is expected free, as written. */
  until?: string;
}

export interface MolarChairRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Chairs in the clinic. */
  chairs: MolarChair[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const WORD: Record<MolarChairState, string> = { free: "Free", busy: "In use", cleaning: "Being cleaned" };
const LOOK: Record<MolarChairState, string> = { free: "border-foreground bg-card", busy: "border-foreground bg-foreground", cleaning: "border-dashed border-foreground bg-card" };

/** A chairs row. Each treatment chair as a chip with a small shape (open for free, solid for in use, dashed for being cleaned), the state in words and the time it is expected free. A line counts the free chairs (1 of 3 chairs free). States come from the front desk as props. */
const MolarChairRow = React.forwardRef<HTMLDivElement, MolarChairRowProps>(({ chairs, className, ...props }, ref) => {
  const free = chairs.filter((c) => c.state === "free").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {chairs.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-2 rounded-md border-2 border-border px-2 py-1 text-xs text-foreground"><span className="flex items-center gap-2"><span aria-hidden className={cn("block h-3 w-3 rounded-full border-2", LOOK[c.state])} /><span className="text-sm font-semibold">{c.name}</span></span><span className="font-semibold">{WORD[c.state]}{c.until ? `, until ${c.until}` : ""}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{free} of {plural(chairs.length, "chair")} free</p>
    </div>
  );
});
MolarChairRow.displayName = "MolarChairRow";

export { MolarChairRow };
