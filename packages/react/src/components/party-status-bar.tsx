"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PartyMember { id: string; name: string; hp: number; maxHp: number; /** Short role such as Tank. */ role?: string }
export interface PartyStatusBarProps extends React.HTMLAttributes<HTMLUListElement> {
  members: readonly PartyMember[];
  /** Share of max HP below which a member is called Low. */
  lowAt?: number;
}

/** Party health bars. A member at zero is marked Down, and a low one says Low in text. */
const PartyStatusBar = React.forwardRef<HTMLUListElement, PartyStatusBarProps>(({ members, lowAt = 0.3, className, ...props }, ref) => (
  <ul ref={ref} className={cn("space-y-1.5 rounded-md border border-border bg-card p-2", className)} {...props}>
    {members.map((m) => { const s = m.hp / m.maxHp, down = m.hp <= 0, low = !down && s < lowAt; return (
      <li key={m.id} className="flex items-center gap-2">
        <span className="w-20 shrink-0 truncate text-sm text-foreground">{m.name}</span>
        <div role="progressbar" aria-label={`${m.name} health`} aria-valuemin={0} aria-valuemax={m.maxHp} aria-valuenow={m.hp} aria-valuetext={`${m.hp} of ${m.maxHp}${down ? ", down" : low ? ", low" : ""}`} className="h-3 flex-1 overflow-hidden rounded-sm bg-muted"><div className={cn("h-full transition-[width] duration-200 ease-out motion-reduce:transition-none", low ? "bg-destructive" : "bg-primary")} style={{ width: `${Math.max(s, 0) * 100}%` }} /></div>
        <span className="w-16 text-right text-xs tabular-nums text-muted-foreground">{down ? "Down" : low ? `Low ${m.hp}` : m.hp}</span>
      </li>); })}
  </ul>
));
PartyStatusBar.displayName = "PartyStatusBar";

export { PartyStatusBar };
