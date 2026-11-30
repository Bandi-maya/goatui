"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { Initials } from "../lib/initials";

export interface PlayerStatCell { label: string; value: number | string; /** Share 0 to 1 against the best in the squad, draws a bar. */ share?: number }
export interface PlayerStatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  position: string;
  number?: number;
  stats: readonly PlayerStatCell[];
  onOpen?: () => void;
}

/** A player with shirt number, position and a few stats. Each stat can carry a thin bar scaled against the squad leader. */
const PlayerStatRow = React.forwardRef<HTMLDivElement, PlayerStatRowProps>(({ name, position, number, stats, onOpen, className, ...props }, ref) => {
  const inner = (
    <>
      <Initials name={name} size={40} />
      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{number != null && <span className="mr-1.5 tabular-nums text-muted-foreground">{number}</span>}{name}</span><span className="block text-xs text-muted-foreground">{position}</span></span>
      <dl className="flex gap-3">{stats.map((s) => <div key={s.label} className="w-10 text-center"><dd className="text-sm font-semibold tabular-nums text-foreground">{s.value}</dd><dt className="text-[10px] uppercase text-muted-foreground">{s.label}</dt>{s.share != null && <span aria-hidden className="mx-auto mt-0.5 block h-1 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-foreground" style={{ width: `${s.share * 100}%` }} /></span>}</div>)}</dl>
    </>
  );
  return <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>{onOpen ? <button type="button" onClick={onOpen} className="flex min-h-16 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{inner}</button> : <div className="flex min-h-16 items-center gap-3 px-3 py-2">{inner}</div>}</div>;
});
PlayerStatRow.displayName = "PlayerStatRow";

export { PlayerStatRow };
