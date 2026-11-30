"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReferralSourceTileProps {
  source: string;
  candidates: number;
  hires: number;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

/** Where candidates come from. Shows hire rate (hires over candidates) as text and a bar. */
function ReferralSourceTile({ source, candidates, hires, selected, onSelect, className }: ReferralSourceTileProps) {
  const rate = candidates > 0 ? Math.round((hires / candidates) * 100) : 0;
  const body = (<>
    <span className="block text-xs text-muted-foreground">{source}</span>
    <span className="block text-xl font-semibold tabular-nums text-foreground">{candidates}<span className="text-sm font-normal text-muted-foreground"> candidates</span></span>
    <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${rate}%` }} /></span>
    <span className="mt-1 block text-xs text-muted-foreground">{hires} hired, {rate} percent hire rate</span>
  </>);
  const cls = cn("block w-full rounded-2xl border bg-card p-4 text-left text-card-foreground", selected ? "border-primary" : "border-border", className);
  return onSelect ? <button type="button" aria-pressed={selected} onClick={onSelect} className={cn(cls, "min-h-11 transition-[transform,background-color] hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none")}>{body}</button> : <div className={cls}>{body}</div>;
}

export { ReferralSourceTile };
