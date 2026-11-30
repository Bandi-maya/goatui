"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkPenaltyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Penalty box entries. */
  penalties: IcerinkPenalty[];
}

export interface IcerinkPenalty {
  id: string;
  /** Player as written. */
  label: string;
  /** Minutes shown for the entry. */
  minutes: number;
}

/** A penalty box row. One line for each entry with the player and the minutes shown as a chip, and a line in words (Penalty 2 listed, total 4 min, or Penalty none listed). Entries are props from the desk, display only. */
const IcerinkPenaltyRow = React.forwardRef<HTMLDivElement, IcerinkPenaltyRowProps>(({ penalties, className, ...props }, ref) => {
  const total = penalties.reduce((a, p) => a + p.minutes, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{penalties.map((p) => (<li key={p.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold text-foreground"><span className="flex-1">{p.label}</span><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{`${p.minutes} min`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{penalties.length === 0 ? "Penalty none listed" : `Penalty ${penalties.length} listed, total ${total} min`}</p>
    </div>
  );
});
IcerinkPenaltyRow.displayName = "IcerinkPenaltyRow";

export { IcerinkPenaltyRow };
