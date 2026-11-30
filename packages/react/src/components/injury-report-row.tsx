"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InjuryEntry {
  id: string;
  player: string;
  injury: string;
  status: "out" | "doubt" | "back";
  returnLabel: string;
}

const STATUS_META = {
  out: { label: "Out", cls: "bg-destructive/10 text-destructive" },
  doubt: { label: "Doubtful", cls: "bg-warning/10 text-warning" },
  back: { label: "Back", cls: "bg-success/10 text-success" },
} as const;

const DEFAULT_INJURIES: InjuryEntry[] = [
  { id: "i1", player: "Anirudh Thapa", injury: "hamstring", status: "doubt", returnLabel: "late fitness test" },
  { id: "i2", player: "Sandesh Jhingan", injury: "ankle", status: "out", returnLabel: "~3 weeks" },
  { id: "i3", player: "Liston Colaco", injury: "knock", status: "back", returnLabel: "full training" },
];

/** Injury report: player, injury, availability status, return estimate. */
export interface InjuryReportRowProps extends React.HTMLAttributes<HTMLDivElement> {
  team?: string;
  injuries?: InjuryEntry[];
}

export const InjuryReportRow = React.forwardRef<HTMLDivElement, InjuryReportRowProps>(
  function InjuryReportRow({ className, team = "Chennai City", injuries = DEFAULT_INJURIES, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Injury report</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">{team}</p>
        <ul className="mt-3 space-y-2">
          {injuries.map((i) => {
            const meta = STATUS_META[i.status];
            return (
              <li key={i.id} className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0">
                  <span className="block truncate text-foreground">{i.player}</span>
                  <span className="block text-xs text-muted-foreground">
                    {i.injury} · {i.returnLabel}
                  </span>
                </span>
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", meta.cls)}>
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default InjuryReportRow;
