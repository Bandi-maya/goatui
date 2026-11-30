"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopMakersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Makers with the pieces of theirs on the shelf. */
  makers: PotteryshopMaker[];
}

export interface PotteryshopMaker {
  id: string;
  /** Maker as written. */
  label: string;
  /** Pieces on the shelf. */
  pieces: number;
}

/** A pieces by maker row. A line for each maker with an initials badge, the name and the pieces on the shelf, and a line in words (Makers 3, 26 pieces, most Ana). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopMakersRow = React.forwardRef<HTMLDivElement, PotteryshopMakersRowProps>(({ makers, className, ...props }, ref) => {
  const total = makers.reduce((a, m) => a + m.pieces, 0);
  const top = Math.max(0, ...makers.map((m) => m.pieces));
  const most = makers.find((m) => m.pieces === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{makers.map((m) => (<li key={m.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground", m === most ? "bg-foreground text-background" : "bg-card")}>{m.label.slice(0, 1).toUpperCase()}</span><span className="flex-1 truncate">{m.label}</span><span>{m.pieces}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{makers.length === 0 || !most || total === 0 ? "Makers none on the shelf" : `Makers ${makers.length}, ${total} ${total === 1 ? "piece" : "pieces"}, most ${most.label}`}</p>
    </div>
  );
});
PotteryshopMakersRow.displayName = "PotteryshopMakersRow";

export { PotteryshopMakersRow };
