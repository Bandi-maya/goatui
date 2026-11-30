"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkBenchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Players on the team list. */
  players: IcerinkPlayer[];
}

export interface IcerinkPlayer {
  id: string;
  /** Player number as written. */
  label: string;
  /** Whether the player is on the ice. */
  onIce: boolean;
}

/** A team bench row. A numbered cell for each player, solid when on the ice and dashed when on the bench, and a line in words (Bench 3 of 6 on ice, 3 on the bench). States are props from the desk, display only. */
const IcerinkBenchRow = React.forwardRef<HTMLDivElement, IcerinkBenchRowProps>(({ players, className, ...props }, ref) => {
  const n = players.filter((p) => p.onIce).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-6 gap-1.5">{players.map((p) => (<li key={p.id} className={cn("flex h-8 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", p.onIce ? "bg-foreground text-card" : "border-dashed text-foreground")}>{p.label}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bench ${n} of ${players.length} on ice, ${players.length - n} on the bench`}</p>
    </div>
  );
});
IcerinkBenchRow.displayName = "IcerinkBenchRow";

export { IcerinkBenchRow };
