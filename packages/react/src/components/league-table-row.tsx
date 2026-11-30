"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FormResult = "W" | "D" | "L";

export interface LeagueTableRowProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: number;
  team?: string;
  played?: number;
  won?: number;
  drawn?: number;
  lost?: number;
  goalDifference?: number;
  points?: number;
  form?: FormResult[];
  zone?: "title" | "europe" | "relegation" | "none";
}

const FORM_TONE: Record<FormResult, string> = {
  W: "bg-success text-success-foreground",
  D: "bg-muted-foreground/40 text-background",
  L: "bg-destructive text-destructive-foreground",
};

const ZONE_BAR = {
  title: "bg-success",
  europe: "bg-primary",
  relegation: "bg-destructive",
  none: "bg-transparent",
} as const;

/** League table row: position, club, record, points and last-five form dots. */
export const LeagueTableRow = React.forwardRef<HTMLDivElement, LeagueTableRowProps>(function LeagueTableRow(
  {
    className,
    position = 2,
    team = "Harbor United",
    played = 27,
    won = 18,
    drawn = 5,
    lost = 4,
    goalDifference = 31,
    points = 59,
    form = ["W", "W", "D", "W", "L"],
    zone = "europe",
    ...props
  },
  ref
) {
  const gd = goalDifference > 0 ? `+${goalDifference}` : `${goalDifference}`;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className={cn("w-1 shrink-0 self-stretch rounded-full", ZONE_BAR[zone])} aria-hidden="true" />
      <span className="w-5 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{position}</span>
      <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{team}</p>
      <span className="hidden shrink-0 text-xs tabular-nums text-muted-foreground sm:inline">{played}</span>
      <span className="hidden shrink-0 text-xs tabular-nums text-muted-foreground sm:inline">{won}-{drawn}-{lost}</span>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{gd}</span>
      <span className="w-7 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{points}</span>
      <span className="flex shrink-0 gap-0.5" role="img" aria-label={`Form: ${form.join(", ")}`}>
        {form.map((r, i) => (
          <span key={i} className={cn("flex size-4 items-center justify-center rounded-full text-[8px] font-bold", FORM_TONE[r])} aria-hidden="true">
            {r}
          </span>
        ))}
      </span>
    </div>
  );
});
