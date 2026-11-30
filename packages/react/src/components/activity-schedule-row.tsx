"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ActivityEnergy = "calm" | "lively" | "wild";

export interface ActivityScheduleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Start time text. */
  time: string;
  activity: string;
  /** Minutes it runs. */
  minutes: number;
  energy: ActivityEnergy;
  /** Who leads it. */
  lead: string;
}

const E: Record<ActivityEnergy, { word: string; n: number }> = { calm: { word: "Calm", n: 1 }, lively: { word: "Lively", n: 2 }, wild: { word: "Wild", n: 3 } };

/** An activity schedule row. A time, the activity, how long and who leads, and an energy level drawn as one to three rising bars with the word Calm, Lively or Wild. */
const ActivityScheduleRow = React.forwardRef<HTMLDivElement, ActivityScheduleRowProps>(({ time, activity, minutes, energy, lead, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
    <p className="w-[4.5rem] shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-foreground">{time}</p>
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{activity}</p>
      <p className="text-xs text-muted-foreground">{minutes} min, led by {lead}</p>
    </div>
    <div className="flex shrink-0 flex-col items-center gap-0.5">
      <span aria-hidden className="flex h-5 items-end gap-0.5">{[1, 2, 3].map((i) => <span key={i} className={cn("w-1.5 rounded-sm border border-foreground", i <= E[energy].n ? "bg-foreground" : "bg-transparent")} style={{ height: `${i * 6 + 2}px` }} />)}</span>
      <span className="text-xs font-semibold text-foreground">{E[energy].word}</span>
    </div>
  </div>
));
ActivityScheduleRow.displayName = "ActivityScheduleRow";

export { ActivityScheduleRow };
