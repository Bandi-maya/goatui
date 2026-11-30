"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Next fixture countdown: crests facing off with a days/hours/mins strip. */
export interface FixtureCountdownCardProps extends React.HTMLAttributes<HTMLDivElement> {
  homeTeam?: string;
  awayTeam?: string;
  venue?: string;
  days?: number;
  hours?: number;
  mins?: number;
}

export const FixtureCountdownCard = React.forwardRef<HTMLDivElement, FixtureCountdownCardProps>(
  function FixtureCountdownCard(
    {
      className,
      homeTeam = "Chennai City",
      awayTeam = "Kerala Blasters",
      venue = "Marina Arena",
      days = 2,
      hours = 14,
      mins = 32,
      ...props
    },
    ref
  ) {
    const units = [
      { v: days, l: "days" },
      { v: hours, l: "hrs" },
      { v: mins, l: "min" },
    ];
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">Next match</p>
        <div className="mt-2.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div>
            <span aria-hidden="true" className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {homeTeam.slice(0, 2).toUpperCase()}
            </span>
            <p className="mt-1 text-xs font-medium text-foreground">{homeTeam}</p>
          </div>
          <span className="font-serif text-lg text-muted-foreground">v</span>
          <div>
            <span aria-hidden="true" className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-warning/10 text-xs font-bold text-warning">
              {awayTeam.slice(0, 2).toUpperCase()}
            </span>
            <p className="mt-1 text-xs font-medium text-foreground">{awayTeam}</p>
          </div>
        </div>
        <div className="mt-3 flex justify-center gap-2">
          {units.map((u) => (
            <div key={u.l} className="w-14 rounded-md border border-border py-1.5">
              <p className="font-serif text-xl text-foreground tabular-nums">{u.v}</p>
              <p className="text-[9px] uppercase tracking-wide text-muted-foreground">{u.l}</p>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[11px] text-muted-foreground">{venue}</p>
      </div>
    );
  }
);

export default FixtureCountdownCard;
