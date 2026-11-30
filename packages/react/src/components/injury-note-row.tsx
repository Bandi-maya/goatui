"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InjuryNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  player?: string;
  club?: string;
  injury?: string;
  status?: "out" | "doubtful" | "back-in-training";
  expectedReturn?: string;
  note?: string;
}

const STATUS_META = {
  out: { label: "Out", tone: "bg-destructive/10 text-destructive" },
  doubtful: { label: "Doubtful", tone: "bg-warning/10 text-warning" },
  "back-in-training": { label: "Back in training", tone: "bg-success/10 text-success" },
} as const;

/** Injury report note row: player, injury, status and expected return. */
export const InjuryNoteRow = React.forwardRef<HTMLDivElement, InjuryNoteRowProps>(function InjuryNoteRow(
  {
    className,
    player = "Sam Okafor",
    club = "Kestrel City",
    injury = "Hamstring strain",
    status = "doubtful",
    expectedReturn = "Dec 6",
    note = "Scanned Tuesday; club will reassess after light training.",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{player} <span className="font-normal text-muted-foreground">· {club}</span></p>
          <p className="break-words text-xs text-muted-foreground">{injury} · back {expectedReturn}</p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
      </div>
      <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
});
