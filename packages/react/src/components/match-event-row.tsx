"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MatchEventType = "goal" | "yellow" | "red" | "sub" | "var";

export interface MatchEventRowProps extends React.HTMLAttributes<HTMLDivElement> {
  minute?: number;
  type?: MatchEventType;
  player?: string;
  detail?: string;
  team?: string;
}

const EVENT_META: Record<MatchEventType, { label: string; tone: string }> = {
  goal: { label: "Goal", tone: "bg-success/10 text-success" },
  yellow: { label: "Yellow card", tone: "bg-warning/10 text-warning" },
  red: { label: "Red card", tone: "bg-destructive/10 text-destructive" },
  sub: { label: "Substitution", tone: "bg-primary/10 text-primary" },
  var: { label: "VAR check", tone: "bg-muted text-muted-foreground" },
};

/** Match event timeline row: minute badge, event type, player and detail. */
export const MatchEventRow = React.forwardRef<HTMLDivElement, MatchEventRowProps>(function MatchEventRow(
  { className, minute = 54, type = "goal", player = "Marco Estève", detail = "Left-footed finish from the edge of the box", team = "Northgate FC", ...props }, ref
) {
  const meta = EVENT_META[type];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-9 shrink-0 rounded-md bg-muted px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums text-foreground">
        {minute}&prime;
      </span>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{player}</p>
        <p className="break-words text-xs text-muted-foreground">{detail} · {team}</p>
      </div>
    </div>
  );
});
