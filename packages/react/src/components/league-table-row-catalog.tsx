"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LeagueClubCatalog {
  id: string;
  pos: number;
  club: string;
  played: number;
  points: number;
  form: ("W" | "D" | "L")[];
}

const DEFAULT_CLUBS: LeagueClubCatalog[] = [
  { id: "c1", pos: 1, club: "Mohun Bagan", played: 12, points: 28, form: ["W", "W", "D", "W", "W"] },
  { id: "c2", pos: 2, club: "Mumbai City", played: 12, points: 25, form: ["W", "D", "W", "L", "W"] },
  { id: "c3", pos: 3, club: "Bengaluru FC", played: 12, points: 21, form: ["D", "L", "W", "D", "L"] },
];

const FORM_CLS = { W: "bg-success text-success-foreground", D: "bg-border text-muted-foreground", L: "bg-destructive text-destructive-foreground" } as const;

/** League table rows: position, club, played, points, last-five form dots. */
export interface LeagueTableRowPropsCatalog extends React.HTMLAttributes<HTMLDivElement> {
  clubs?: LeagueClubCatalog[];
  highlightId?: string;
}

export const LeagueTableRowCatalog = React.forwardRef<HTMLDivElement, LeagueTableRowPropsCatalog>(
  function LeagueTableRowCatalog({ className, clubs = DEFAULT_CLUBS, highlightId = "c2", ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="grid grid-cols-[1.4rem_1fr_1.6rem_1.8rem_auto] items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">
          <span>#</span><span>Club</span><span className="text-center">P</span><span className="text-center">Pts</span><span>Form</span>
        </div>
        <div className="mt-1.5 border-t border-dashed border-border" />
        <ul className="mt-1.5">
          {clubs.map((c) => (
            <li
              key={c.id}
              className={cn(
                "grid grid-cols-[1.4rem_1fr_1.6rem_1.8rem_auto] items-center gap-2 rounded-md px-1 py-1.5 text-sm",
                c.id === highlightId && "bg-primary/10"
              )}
            >
              <span className="text-xs text-muted-foreground tabular-nums">{c.pos}</span>
              <span className="truncate font-medium text-foreground">{c.club}</span>
              <span className="text-center text-xs text-muted-foreground tabular-nums">{c.played}</span>
              <span className="text-center font-semibold text-foreground tabular-nums">{c.points}</span>
              <span className="flex gap-0.5">
                {c.form.map((f, i) => (
                  <span key={i} className={cn("flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold", FORM_CLS[f])}>
                    {f}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default LeagueTableRowCatalog;
