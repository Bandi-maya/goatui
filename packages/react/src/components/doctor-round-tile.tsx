"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DoctorRoundState = "before" | "during" | "done";

export interface DoctorRoundTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Care team name, for example Medical team B. */
  team: string;
  /** Window start text. */
  from: string;
  /** Window end text. */
  to: string;
  /** Round state. Supplied by the parent. */
  state: DoctorRoundState;
}

/** A doctor round window tile. The team, the window in large type, a three step track (Before, Round, Done) with the current step solid, and a state in words with advice to stay close by while the round is due. */
const DoctorRoundTile = React.forwardRef<HTMLDivElement, DoctorRoundTileProps>(({ team, from, to, state, className, ...props }, ref) => {
  const steps: { id: DoctorRoundState; label: string }[] = [{ id: "before", label: "Not yet" }, { id: "during", label: "Round" }, { id: "done", label: "Done" }];
  const at = steps.findIndex((s) => s.id === state);
  const word = state === "before" ? "Round has not started, please stay near" : state === "during" ? "Round in progress, the team will reach you soon" : "Round finished for today";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", state === "during" ? "border-foreground" : "border-border", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Doctor round</p>
      <p className="mt-0.5 text-sm font-semibold text-foreground">{team}</p>
      <p className="mt-1 whitespace-nowrap text-xl font-bold tabular-nums text-foreground">{from} to {to}</p>
      <ol className="mt-3 flex gap-1.5">{steps.map((s, i) => <li key={s.id} aria-current={i === at ? "step" : undefined} className="min-w-0 flex-1"><span className={cn("block h-2 rounded-md border-2 border-foreground", i < at ? "bg-foreground opacity-60" : i === at ? "bg-foreground" : "bg-card")} /><span className={cn("mt-1 block text-[11px]", i === at ? "font-semibold text-foreground" : "text-muted-foreground")}>{s.label}</span></li>)}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
DoctorRoundTile.displayName = "DoctorRoundTile";

export { DoctorRoundTile };
